import { type Job, type InsertJob, type Application, type InsertApplication, type User, type InsertUser, type AuthUser, type SignupRequest } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(userData: SignupRequest): Promise<AuthUser>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  validateUser(email: string, password: string): Promise<AuthUser | null>;

  // Job methods
  getJobs(filters?: {
    search?: string;
    location?: string;
    type?: string[];
    experienceLevel?: string[];
    salaryRange?: string;
    locationType?: "local" | "foreign";
  }, userId?: string): Promise<Job[]>;
  getJob(id: string): Promise<Job | undefined>;
  getJobsByEmployer(employerId: string): Promise<Job[]>;
  getRecommendedJobs(jobId: string, limit?: number): Promise<Job[]>;
  createJob(job: InsertJob): Promise<Job>;
  updateJob(id: string, updates: Partial<InsertJob>): Promise<Job | undefined>;
  deleteJob(id: string): Promise<boolean>;

  // Application methods
  getApplications(): Promise<Application[]>;
  getApplicationsByJob(jobId: string): Promise<Application[]>;
  getApplicationsByApplicant(email: string): Promise<Application[]>;
  getApplicationsByUser(userId: string): Promise<Application[]>;
  createApplication(application: InsertApplication): Promise<Application>;
  updateApplicationStatus(id: string, status: string): Promise<Application | undefined>;

  // CMS - Blog Posts
  createBlogPost(data: any): Promise<any>;
  getAllBlogPosts(): Promise<any[]>;
  getBlogPost(id: string): Promise<any | undefined>;
  updateBlogPost(id: string, data: any): Promise<any>;
  deleteBlogPost(id: string): Promise<void>;

  // CMS - Content Management
  createCmsContent(data: any): Promise<any>;
  getAllCmsContent(): Promise<any[]>;
  getCmsContent(id: string): Promise<any | undefined>;
  updateCmsContent(id: string, data: any): Promise<any>;
  deleteCmsContent(id: string): Promise<void>;

  // CMS - Media Files
  createMediaFile(data: any): Promise<any>;
  getAllMediaFiles(): Promise<any[]>;
  getMediaFile(id: string): Promise<any | undefined>;
  deleteMediaFile(id: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private jobs: Map<string, Job>;
  private applications: Map<string, Application>;
  private blogPosts: Map<string, any>;
  private cmsContent: Map<string, any>;
  private mediaFiles: Map<string, any>;

  constructor() {
    this.users = new Map();
    this.jobs = new Map();
    this.applications = new Map();
    this.blogPosts = new Map();
    this.cmsContent = new Map();
    this.mediaFiles = new Map();
    
    // Initialize with some sample data
    this.initializeSampleData();
  }

  private async initializeSampleData() {
    // Create sample employer
    const employer = await this.createUser({
      name: "TechCorp HR",
      password: "password123",
      email: "hr@techcorp.com",
      role: "employer",
      companyName: "TechCorp Inc."
    });

    // Create sample jobs
    await this.createJob({
      title: "Senior Frontend Developer",
      company: "TechCorp Inc.",
      location: "San Francisco, CA",
      type: "full-time",
      experienceLevel: "senior",
      salaryRange: "$120k - $150k",
      description: "We're looking for a talented frontend developer to join our growing team. You'll work on cutting-edge React applications and collaborate with our design team to create amazing user experiences.",
      requiredSkills: ["React", "TypeScript", "Node.js"],
      employerId: employer.id,
      status: "active",
      locationType: "local",
      isPremium: "true"
    });

    await this.createJob({
      title: "Full Stack Developer",
      company: "StartupXYZ",
      location: "Remote",
      type: "full-time",
      experienceLevel: "mid",
      salaryRange: "$90k - $130k",
      description: "Join our innovative startup as a full-stack developer. You'll have the opportunity to work across our entire tech stack and help build products that make a real impact.",
      requiredSkills: ["Python", "Django", "PostgreSQL"],
      employerId: employer.id,
      status: "active",
      locationType: "local",
      isPremium: "false"
    });

    await this.createJob({
      title: "Mobile App Developer",
      company: "AppTech Solutions",
      location: "New York, NY",
      type: "contract",
      experienceLevel: "mid",
      salaryRange: "$80k - $110k",
      description: "We're seeking an experienced mobile developer to create iOS and Android applications. This is a great opportunity to work on consumer-facing apps with millions of users.",
      requiredSkills: ["React Native", "Swift", "Kotlin"],
      employerId: employer.id,
      status: "active",
      locationType: "local",
      isPremium: "false"
    });

    // Create sample foreign jobs
    await this.createJob({
      title: "Senior Software Engineer - Europe",
      company: "TechGlobal",
      location: "London, UK",
      type: "full-time",
      experienceLevel: "senior",
      salaryRange: "£80k - £110k",
      description: "Join our London team as a Senior Software Engineer. Work with cutting-edge technology in one of Europe's leading tech hubs.",
      requiredSkills: ["Java", "Spring Boot", "AWS"],
      employerId: employer.id,
      status: "active",
      locationType: "foreign",
      isPremium: "true"
    });

    await this.createJob({
      title: "DevOps Engineer - Asia Pacific",
      company: "CloudTech Solutions",
      location: "Singapore",
      type: "full-time",
      experienceLevel: "mid",
      salaryRange: "S$90k - S$120k",
      description: "Exciting opportunity to work in Singapore's vibrant tech ecosystem. Help build and maintain cloud infrastructure for our global clients.",
      requiredSkills: ["Docker", "Kubernetes", "Terraform"],
      employerId: employer.id,
      status: "active",
      locationType: "foreign",
      isPremium: "false"
    });
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(userData: SignupRequest): Promise<AuthUser> {
    const id = randomUUID();
    const user: User = { 
      id, 
      username: userData.email,
      email: userData.email,
      password: userData.password,
      role: userData.role || "job_seeker",
      companyName: userData.companyName || null,
      headline: null,
      location: null,
      skills: null,
      resumeUrl: null,
      experienceYears: null,
      companyLogoUrl: null,
      companyWebsite: null,
      companyLocation: null,
      companyAbout: null,
      isSubscribed: "false",
      subscriptionType: null,
      subscriptionExpiresAt: null
    };
    this.users.set(id, user);
    
    return {
      id,
      name: userData.name,
      email: userData.email,
      role: userData.role,
      companyName: userData.companyName,
      isSubscribed: "false"
    };
  }

  async validateUser(email: string, password: string): Promise<AuthUser | null> {
    const user = await this.getUserByEmail(email);
    if (!user || user.password !== password) {
      return null;
    }
    
    return {
      id: user.id,
      name: user.username, // Using username as display name
      email: user.email,
      role: user.role as "job_seeker" | "employer",
      companyName: user.companyName || undefined
    };
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;

    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  // Job methods
  async getJobs(filters?: {
    search?: string;
    location?: string;
    type?: string[];
    experienceLevel?: string[];
    salaryRange?: string;
    locationType?: "local" | "foreign";
  }, userId?: string): Promise<Job[]> {
    let jobs = Array.from(this.jobs.values()).filter(job => job.status === "active");

    // Handle location type filtering with subscription check
    if (filters?.locationType) {
      if (filters.locationType === "foreign") {
        // Check if user is subscribed to access foreign jobs
        if (userId) {
          const user = await this.getUser(userId);
          if (!user || user.isSubscribed !== "true") {
            throw new Error("SUBSCRIPTION_REQUIRED");
          }
        } else {
          throw new Error("SUBSCRIPTION_REQUIRED");
        }
      }
      jobs = jobs.filter(job => job.locationType === filters.locationType);
    }

    if (filters) {
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        jobs = jobs.filter(job => 
          job.title.toLowerCase().includes(searchLower) ||
          job.company.toLowerCase().includes(searchLower) ||
          job.description.toLowerCase().includes(searchLower) ||
          (job.requiredSkills || []).some(skill => skill.toLowerCase().includes(searchLower))
        );
      }

      if (filters.location) {
        const locationLower = filters.location.toLowerCase();
        jobs = jobs.filter(job => 
          job.location.toLowerCase().includes(locationLower)
        );
      }

      if (filters.type && filters.type.length > 0) {
        jobs = jobs.filter(job => filters.type!.includes(job.type));
      }

      if (filters.experienceLevel && filters.experienceLevel.length > 0) {
        jobs = jobs.filter(job => filters.experienceLevel!.includes(job.experienceLevel));
      }
    }

    return jobs.sort((a, b) => new Date(b.postedDate!).getTime() - new Date(a.postedDate!).getTime());
  }

  async getJob(id: string): Promise<Job | undefined> {
    return this.jobs.get(id);
  }

  async getJobsByEmployer(employerId: string): Promise<Job[]> {
    return Array.from(this.jobs.values())
      .filter(job => job.employerId === employerId)
      .sort((a, b) => new Date(b.postedDate!).getTime() - new Date(a.postedDate!).getTime());
  }

  async getRecommendedJobs(jobId: string, limit: number = 5): Promise<Job[]> {
    const currentJob = await this.getJob(jobId);
    if (!currentJob) return [];

    const allJobs = Array.from(this.jobs.values())
      .filter(job => job.id !== jobId && job.status === "active");

    // Score jobs based on similarity
    const scoredJobs = allJobs.map(job => {
      let score = 0;
      
      // Location match (highest priority)
      if (job.location.toLowerCase() === currentJob.location.toLowerCase()) {
        score += 10;
      } else if (job.location.toLowerCase().includes(currentJob.location.toLowerCase()) || 
                 currentJob.location.toLowerCase().includes(job.location.toLowerCase())) {
        score += 5;
      }
      
      // Job type match
      if (job.type === currentJob.type) {
        score += 8;
      }
      
      // Experience level match
      if (job.experienceLevel === currentJob.experienceLevel) {
        score += 6;
      }
      
      // Skills overlap
      const currentSkills = (currentJob.requiredSkills || []).map(s => s.toLowerCase());
      const jobSkills = (job.requiredSkills || []).map(s => s.toLowerCase());
      const commonSkills = currentSkills.filter(skill => jobSkills.includes(skill));
      score += commonSkills.length * 3;
      
      // Company match (same company jobs)
      if (job.company.toLowerCase() === currentJob.company.toLowerCase()) {
        score += 4;
      }

      return { job, score };
    });

    // Sort by score descending and return top results
    return scoredJobs
      .filter(item => item.score > 0) // Only return jobs with some similarity
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map(item => item.job);
  }

  async createJob(job: InsertJob): Promise<Job> {
    const id = randomUUID();
    const newJob: Job = { 
      id, 
      title: job.title,
      company: job.company,
      location: job.location,
      type: job.type,
      experienceLevel: job.experienceLevel,
      salaryRange: job.salaryRange || null,
      description: job.description,
      requiredSkills: job.requiredSkills || null,
      status: job.status || "active",
      locationType: job.locationType || "local",
      isPremium: job.isPremium || "false",
      applyLink: job.applyLink || null,
      employerId: job.employerId,
      postedDate: new Date()
    };
    this.jobs.set(id, newJob);
    return newJob;
  }

  async updateJob(id: string, updates: Partial<InsertJob>): Promise<Job | undefined> {
    const job = this.jobs.get(id);
    if (!job) return undefined;

    const updatedJob = { ...job, ...updates };
    this.jobs.set(id, updatedJob);
    return updatedJob;
  }

  async deleteJob(id: string): Promise<boolean> {
    return this.jobs.delete(id);
  }

  // Application methods
  async getApplications(): Promise<Application[]> {
    return Array.from(this.applications.values())
      .sort((a, b) => new Date(b.appliedDate!).getTime() - new Date(a.appliedDate!).getTime());
  }

  async getApplicationsByJob(jobId: string): Promise<Application[]> {
    return Array.from(this.applications.values())
      .filter(app => app.jobId === jobId)
      .sort((a, b) => new Date(b.appliedDate!).getTime() - new Date(a.appliedDate!).getTime());
  }

  async getApplicationsByApplicant(email: string): Promise<Application[]> {
    return Array.from(this.applications.values())
      .filter(app => app.applicantEmail === email)
      .sort((a, b) => new Date(b.appliedDate!).getTime() - new Date(a.appliedDate!).getTime());
  }

  async getApplicationsByUser(userId: string): Promise<Application[]> {
    return Array.from(this.applications.values())
      .filter(app => app.applicantId === userId)
      .sort((a, b) => new Date(b.appliedDate!).getTime() - new Date(a.appliedDate!).getTime());
  }

  async createApplication(application: InsertApplication): Promise<Application> {
    const id = randomUUID();
    const newApplication: Application = { 
      id,
      jobId: application.jobId,
      applicantId: application.applicantId || null,
      applicantName: application.applicantName,
      applicantEmail: application.applicantEmail,
      applicantPhone: application.applicantPhone || null,
      resumeUrl: application.resumeUrl || null,
      coverLetter: application.coverLetter || null,
      portfolioUrl: application.portfolioUrl || null,
      status: application.status || "pending",
      appliedDate: new Date(),
    };
    this.applications.set(id, newApplication);
    return newApplication;
  }

  async updateApplicationStatus(id: string, status: string): Promise<Application | undefined> {
    const application = this.applications.get(id);
    if (!application) return undefined;

    const updatedApplication = { ...application, status };
    this.applications.set(id, updatedApplication);
    return updatedApplication;
  }

  // CMS - Blog Posts methods
  async createBlogPost(data: any): Promise<any> {
    const id = randomUUID();
    const blogPost = {
      id,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.blogPosts.set(id, blogPost);
    return blogPost;
  }

  async getAllBlogPosts(): Promise<any[]> {
    return Array.from(this.blogPosts.values())
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async getBlogPost(id: string): Promise<any | undefined> {
    return this.blogPosts.get(id);
  }

  async updateBlogPost(id: string, data: any): Promise<any> {
    const blogPost = this.blogPosts.get(id);
    if (!blogPost) throw new Error("Blog post not found");

    const updatedBlogPost = {
      ...blogPost,
      ...data,
      updatedAt: new Date(),
    };
    this.blogPosts.set(id, updatedBlogPost);
    return updatedBlogPost;
  }

  async deleteBlogPost(id: string): Promise<void> {
    this.blogPosts.delete(id);
  }

  // CMS - Content Management methods
  async createCmsContent(data: any): Promise<any> {
    const id = randomUUID();
    const cmsContent = {
      id,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.cmsContent.set(id, cmsContent);
    return cmsContent;
  }

  async getAllCmsContent(): Promise<any[]> {
    return Array.from(this.cmsContent.values())
      .sort((a, b) => a.key.localeCompare(b.key));
  }

  async getCmsContent(id: string): Promise<any | undefined> {
    return this.cmsContent.get(id);
  }

  async updateCmsContent(id: string, data: any): Promise<any> {
    const cmsContent = this.cmsContent.get(id);
    if (!cmsContent) throw new Error("CMS content not found");

    const updatedCmsContent = {
      ...cmsContent,
      ...data,
      updatedAt: new Date(),
    };
    this.cmsContent.set(id, updatedCmsContent);
    return updatedCmsContent;
  }

  async deleteCmsContent(id: string): Promise<void> {
    this.cmsContent.delete(id);
  }

  // CMS - Media Files methods
  async createMediaFile(data: any): Promise<any> {
    const id = randomUUID();
    const mediaFile = {
      id,
      ...data,
      uploadedAt: new Date(),
    };
    this.mediaFiles.set(id, mediaFile);
    return mediaFile;
  }

  async getAllMediaFiles(): Promise<any[]> {
    return Array.from(this.mediaFiles.values())
      .sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime());
  }

  async getMediaFile(id: string): Promise<any | undefined> {
    return this.mediaFiles.get(id);
  }

  async deleteMediaFile(id: string): Promise<void> {
    this.mediaFiles.delete(id);
  }
}

export const storage = new MemStorage();
