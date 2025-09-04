import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertJobSchema, insertApplicationSchema, signupSchema, loginSchema, jobSeekerProfileSchema, employerProfileSchema, devLoginSchema } from "@shared/schema";
import { generateToken, authenticateToken, requireRole, optionalAuth } from "./auth";
import { devLogin, devLogout, requireDevAuth, type DevRequest } from "./dev-auth";
import { jobScraper } from "./job-scraper";
import { generateResume, type ResumeData } from "./openai-service";
import { z } from "zod";

// Contact form schema
const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication routes
  app.post("/api/auth/signup", async (req, res) => {
    try {
      const validatedData = signupSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(validatedData.email);
      if (existingUser) {
        return res.status(409).json({ message: "User already exists with this email" });
      }

      const user = await storage.createUser(validatedData);
      const token = generateToken(user);

      res.status(201).json({ user, token });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid input data", errors: error.errors });
      }
      console.error("Signup error:", error);
      res.status(500).json({ message: "Failed to create user" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const validatedData = loginSchema.parse(req.body);
      
      const user = await storage.validateUser(validatedData.email, validatedData.password);
      if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      const token = generateToken(user);
      res.json({ user, token });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid input data", errors: error.errors });
      }
      console.error("Login error:", error);
      res.status(500).json({ message: "Failed to login" });
    }
  });

  app.post("/api/auth/logout", authenticateToken, async (req, res) => {
    // With JWT, logout is typically handled client-side by removing the token
    // Server-side logout would require token blacklisting, which we'll skip for simplicity
    res.json({ message: "Logged out successfully" });
  });

  app.get("/api/auth/verify", authenticateToken, async (req, res) => {
    try {
      const user = await storage.getUser(req.user!.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json({ user });
    } catch (error) {
      console.error("Token verification error:", error);
      res.status(500).json({ message: "Failed to verify token" });
    }
  });

  // Developer authentication routes
  app.post("/api/dev/login", async (req, res) => {
    try {
      const validatedData = devLoginSchema.parse(req.body);
      
      // Handle legacy authentication (password only) vs new authentication (username + password)
      const result = 'username' in validatedData && validatedData.username
        ? await devLogin(
            validatedData.username,
            validatedData.password,
            validatedData.twoFactorCode,
            req.ip,
            req.get('User-Agent')
          )
        : await devLogin(
            validatedData.password, // For legacy auth, password becomes the first parameter
            undefined, // No second password parameter triggers legacy mode
            'twoFactorCode' in validatedData ? validatedData.twoFactorCode : undefined,
            req.ip,
            req.get('User-Agent')
          );
      
      if (!result.success) {
        if (result.requiresTwoFactor) {
          return res.status(200).json({ requiresTwoFactor: true });
        }
        return res.status(401).json({ message: result.error || "Authentication failed" });
      }

      // Set session cookie
      res.cookie('dev_session', result.sessionToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
        sameSite: 'lax', // Change from 'strict' to 'lax' to allow redirects
        path: '/' // Ensure cookie is available site-wide
      });

      res.json({ 
        message: "Developer login successful",
        user: result.user
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid input data", errors: error.errors });
      }
      console.error("Dev login error:", error);
      res.status(500).json({ message: "Failed to authenticate developer" });
    }
  });

  app.post("/api/dev/logout", requireDevAuth, async (req: DevRequest, res) => {
    try {
      if (req.devSessionId) {
        await devLogout(req.devSessionId);
      }
      res.clearCookie('dev_session');
      res.json({ message: "Developer logout successful" });
    } catch (error) {
      console.error("Dev logout error:", error);
      res.status(500).json({ message: "Failed to logout developer" });
    }
  });

  app.get("/api/dev/verify", requireDevAuth, async (req: DevRequest, res) => {
    res.json({ authenticated: true });
  });

  // CMS API routes - all require developer authentication
  
  // Blog posts management
  app.get("/api/dev/blog-posts", requireDevAuth, async (req: DevRequest, res) => {
    try {
      const blogPosts = await storage.getAllBlogPosts();
      res.json(blogPosts);
    } catch (error) {
      console.error("Get blog posts error:", error);
      res.status(500).json({ message: "Failed to fetch blog posts" });
    }
  });

  app.get("/api/dev/blog-posts/:id", requireDevAuth, async (req: DevRequest, res) => {
    try {
      const blogPost = await storage.getBlogPost(req.params.id);
      if (!blogPost) {
        return res.status(404).json({ message: "Blog post not found" });
      }
      res.json(blogPost);
    } catch (error) {
      console.error("Get blog post error:", error);
      res.status(500).json({ message: "Failed to fetch blog post" });
    }
  });

  app.post("/api/dev/blog-posts", requireDevAuth, async (req: DevRequest, res) => {
    try {
      const blogPostData = {
        title: req.body.title,
        slug: req.body.slug,
        content: req.body.content,
        excerpt: req.body.excerpt,
        status: req.body.status || "draft",
        tags: req.body.tags || [],
        featuredImage: req.body.featuredImage,
        seoTitle: req.body.seoTitle,
        seoDescription: req.body.seoDescription,
        publishedAt: req.body.status === "published" ? new Date() : null,
      };
      
      const blogPost = await storage.createBlogPost(blogPostData);
      res.json(blogPost);
    } catch (error) {
      console.error("Create blog post error:", error);
      res.status(500).json({ message: "Failed to create blog post" });
    }
  });

  app.put("/api/dev/blog-posts/:id", requireDevAuth, async (req: DevRequest, res) => {
    try {
      const blogPost = await storage.updateBlogPost(req.params.id, req.body);
      res.json(blogPost);
    } catch (error) {
      console.error("Update blog post error:", error);
      res.status(500).json({ message: "Failed to update blog post" });
    }
  });

  app.delete("/api/dev/blog-posts/:id", requireDevAuth, async (req: DevRequest, res) => {
    try {
      await storage.deleteBlogPost(req.params.id);
      res.json({ message: "Blog post deleted successfully" });
    } catch (error) {
      console.error("Delete blog post error:", error);
      res.status(500).json({ message: "Failed to delete blog post" });
    }
  });

  // CMS content management
  app.get("/api/dev/cms-content", requireDevAuth, async (req: DevRequest, res) => {
    try {
      const cmsContent = await storage.getAllCmsContent();
      res.json(cmsContent);
    } catch (error) {
      console.error("Get CMS content error:", error);
      res.status(500).json({ message: "Failed to fetch CMS content" });
    }
  });

  app.post("/api/dev/cms-content", requireDevAuth, async (req: DevRequest, res) => {
    try {
      const cmsContentData = {
        key: req.body.key,
        value: req.body.value,
        type: req.body.type || "text",
        description: req.body.description,
      };
      
      const cmsContent = await storage.createCmsContent(cmsContentData);
      res.json(cmsContent);
    } catch (error) {
      console.error("Create CMS content error:", error);
      res.status(500).json({ message: "Failed to create CMS content" });
    }
  });

  app.put("/api/dev/cms-content/:id", requireDevAuth, async (req: DevRequest, res) => {
    try {
      const cmsContent = await storage.updateCmsContent(req.params.id, req.body);
      res.json(cmsContent);
    } catch (error) {
      console.error("Update CMS content error:", error);
      res.status(500).json({ message: "Failed to update CMS content" });
    }
  });

  app.delete("/api/dev/cms-content/:id", requireDevAuth, async (req: DevRequest, res) => {
    try {
      await storage.deleteCmsContent(req.params.id);
      res.json({ message: "CMS content deleted successfully" });
    } catch (error) {
      console.error("Delete CMS content error:", error);
      res.status(500).json({ message: "Failed to delete CMS content" });
    }
  });

  // Media management
  app.get("/api/dev/media", requireDevAuth, async (req: DevRequest, res) => {
    try {
      const mediaFiles = await storage.getAllMediaFiles();
      res.json(mediaFiles);
    } catch (error) {
      console.error("Get media files error:", error);
      res.status(500).json({ message: "Failed to fetch media files" });
    }
  });

  app.post("/api/dev/media", requireDevAuth, async (req: DevRequest, res) => {
    try {
      const mediaData = {
        filename: req.body.filename,
        originalName: req.body.originalName,
        mimeType: req.body.mimeType,
        size: req.body.size,
        url: req.body.url,
        alt: req.body.alt,
      };
      
      const mediaFile = await storage.createMediaFile(mediaData);
      res.json(mediaFile);
    } catch (error) {
      console.error("Create media file error:", error);
      res.status(500).json({ message: "Failed to create media file record" });
    }
  });

  app.delete("/api/dev/media/:id", requireDevAuth, async (req: DevRequest, res) => {
    try {
      await storage.deleteMediaFile(req.params.id);
      res.json({ message: "Media file deleted successfully" });
    } catch (error) {
      console.error("Delete media file error:", error);
      res.status(500).json({ message: "Failed to delete media file" });
    }
  });

  // Contact form route
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = contactSchema.parse(req.body);
      
      // In a real app, this would send an email or save to database
      console.log("Contact form submission:", validatedData);
      
      // Simulate processing delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      res.status(200).json({ 
        message: "Message sent successfully",
        data: validatedData 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid input data", errors: error.errors });
      }
      console.error("Contact form error:", error);
      res.status(500).json({ message: "Failed to send message" });
    }
  });

  // Profile routes
  app.get("/api/profile", authenticateToken, async (req, res) => {
    try {
      const user = await storage.getUser(req.user!.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      console.error("Get profile error:", error);
      res.status(500).json({ message: "Failed to fetch profile" });
    }
  });

  app.put("/api/profile", authenticateToken, async (req, res) => {
    try {
      const userId = req.user!.id;
      const userRole = req.user!.role;
      
      let validatedData;
      
      // Validate based on user role
      if (userRole === "job_seeker") {
        validatedData = jobSeekerProfileSchema.parse(req.body);
      } else if (userRole === "employer") {
        validatedData = employerProfileSchema.parse(req.body);
      } else {
        return res.status(400).json({ message: "Invalid user role" });
      }
      
      const updatedUser = await storage.updateUser(userId, validatedData);
      if (!updatedUser) {
        return res.status(404).json({ message: "User not found" });
      }
      
      res.json(updatedUser);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid profile data", errors: error.errors });
      }
      console.error("Update profile error:", error);
      res.status(500).json({ message: "Failed to update profile" });
    }
  });

  // Job routes
  app.get("/api/jobs", optionalAuth, async (req, res) => {
    try {
      const filters = {
        search: req.query.search as string,
        location: req.query.location as string,
        type: req.query.type ? (req.query.type as string).split(',') : undefined,
        experienceLevel: req.query.experienceLevel ? (req.query.experienceLevel as string).split(',') : undefined,
        salaryRange: req.query.salaryRange as string,
        locationType: req.query.locationType as "local" | "foreign" | undefined,
      };

      const userId = req.user?.id;
      const jobs = await storage.getJobs(filters, userId);
      res.json(jobs);
    } catch (error) {
      if (error instanceof Error && error.message === "SUBSCRIPTION_REQUIRED") {
        return res.status(403).json({ 
          message: "Subscription required to access foreign jobs",
          code: "SUBSCRIPTION_REQUIRED"
        });
      }
      console.error("Jobs fetch error:", error);
      res.status(500).json({ message: "Failed to fetch jobs" });
    }
  });

  app.get("/api/jobs/:id", async (req, res) => {
    try {
      const job = await storage.getJob(req.params.id);
      if (!job) {
        return res.status(404).json({ message: "Job not found" });
      }
      res.json(job);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch job" });
    }
  });

  app.get("/api/jobs/recommendations/:id", async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 5;
      const recommendations = await storage.getRecommendedJobs(req.params.id, limit);
      res.json(recommendations);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch job recommendations" });
    }
  });

  app.post("/api/jobs", authenticateToken, requireRole(['employer']), async (req, res) => {
    try {
      const validatedJob = insertJobSchema.parse(req.body);
      // Set employerId from authenticated user
      const jobData = { ...validatedJob, employerId: req.user!.id };
      const job = await storage.createJob(jobData);
      res.status(201).json(job);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid job data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create job" });
    }
  });

  app.put("/api/jobs/:id", authenticateToken, requireRole(['employer']), async (req, res) => {
    try {
      const updates = insertJobSchema.partial().parse(req.body);
      const job = await storage.updateJob(req.params.id, updates);
      if (!job) {
        return res.status(404).json({ message: "Job not found" });
      }
      res.json(job);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid job data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update job" });
    }
  });

  app.delete("/api/jobs/:id", authenticateToken, requireRole(['employer']), async (req, res) => {
    try {
      const deleted = await storage.deleteJob(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Job not found" });
      }
      res.json({ message: "Job deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete job" });
    }
  });

  app.get("/api/employer/:employerId/jobs", authenticateToken, requireRole(['employer']), async (req, res) => {
    try {
      // Only allow employers to see their own jobs
      if (req.user!.id !== req.params.employerId) {
        return res.status(403).json({ message: "Access denied" });
      }
      const jobs = await storage.getJobsByEmployer(req.params.employerId);
      res.json(jobs);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch employer jobs" });
    }
  });

  // Application routes
  app.get("/api/applications", async (req, res) => {
    try {
      const applications = await storage.getApplications();
      res.json(applications);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch applications" });
    }
  });

  app.get("/api/jobs/:jobId/applications", async (req, res) => {
    try {
      const applications = await storage.getApplicationsByJob(req.params.jobId);
      res.json(applications);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch job applications" });
    }
  });

  app.get("/api/user/:userId/applications", authenticateToken, async (req, res) => {
    try {
      // Only allow users to see their own applications
      if (req.user!.id !== req.params.userId) {
        return res.status(403).json({ message: "Access denied" });
      }
      const applications = await storage.getApplicationsByUser(req.params.userId);
      res.json(applications);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user applications" });
    }
  });

  app.post("/api/applications", async (req, res) => {
    try {
      const validatedApplication = insertApplicationSchema.parse(req.body);
      const application = await storage.createApplication(validatedApplication);
      res.status(201).json(application);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid application data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create application" });
    }
  });

  app.put("/api/applications/:id/status", async (req, res) => {
    try {
      const { status } = req.body;
      if (!status) {
        return res.status(400).json({ message: "Status is required" });
      }
      
      const application = await storage.updateApplicationStatus(req.params.id, status);
      if (!application) {
        return res.status(404).json({ message: "Application not found" });
      }
      res.json(application);
    } catch (error) {
      res.status(500).json({ message: "Failed to update application status" });
    }
  });

  // Dashboard stats route
  app.get("/api/employer/:employerId/stats", authenticateToken, requireRole(['employer']), async (req, res) => {
    try {
      // Only allow employers to see their own stats
      if (req.user!.id !== req.params.employerId) {
        return res.status(403).json({ message: "Access denied" });
      }
      
      const jobs = await storage.getJobsByEmployer(req.params.employerId);
      const activeJobs = jobs.filter(job => job.status === "active").length;
      
      let totalApplications = 0;
      let totalViews = 0;
      
      for (const job of jobs) {
        const applications = await storage.getApplicationsByJob(job.id);
        totalApplications += applications.length;
        totalViews += Math.floor(Math.random() * 1000) + 100; // Simulated views
      }

      res.json({
        activeJobs,
        applications: totalApplications,
        views: totalViews
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  // Resume generation endpoint
  app.post("/api/resume/generate", async (req, res) => {
    try {
      const resumeData: ResumeData = req.body;
      
      // Basic validation
      if (!resumeData.fullName || !resumeData.email || !resumeData.phoneNumber) {
        return res.status(400).json({ 
          message: "Missing required fields: fullName, email, and phoneNumber are required" 
        });
      }

      const generatedResume = await generateResume(resumeData);
      res.json(generatedResume);
    } catch (error) {
      console.error("Resume generation error:", error);
      res.status(500).json({ 
        message: "Failed to generate resume. Please try again." 
      });
    }
  });

  // Job scraper endpoints (admin only in production)
  app.post("/api/admin/scrape-jobs", async (req, res) => {
    try {
      console.log('🔍 Manual job scraping triggered');
      const result = await jobScraper.scrapeAndSaveJobs();
      res.json({ 
        message: "Job scraping completed",
        result 
      });
    } catch (error) {
      console.error("Scraping error:", error);
      res.status(500).json({ message: "Failed to scrape jobs" });
    }
  });

  app.get("/api/admin/scraper-status", async (req, res) => {
    try {
      res.json({ 
        status: "active",
        message: "Job scraper is running",
        lastRun: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to get scraper status" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
