import { drizzle } from "drizzle-orm/neon-serverless";
import { neon } from "@neondatabase/serverless";
import { eq, ilike, and, inArray, desc } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { randomUUID } from "crypto";
import { jobs, applications, users, type Job, type Application, type User, type InsertJob, type InsertApplication, type InsertUser, type AuthUser, type SignupRequest } from "@shared/schema";
import type { IStorage } from "./storage";

export class DrizzleStorage implements IStorage {
  private db;

  constructor() {
    if (!process.env.DATABASE_URL) {
      throw new Error("DATABASE_URL environment variable is required");
    }
    
    const sql = neon(process.env.DATABASE_URL);
    this.db = drizzle(sql);
  }

  async init() {
    try {
      console.log('Connected to PostgreSQL with Drizzle ORM');
      await this.initializeSampleData();
    } catch (error) {
      console.error('Failed to initialize Drizzle storage:', error);
      throw error;
    }
  }

  private async initializeSampleData() {
    try {
      // Check if we already have users (to avoid duplicate data)
      const existingUsers = await this.db.select().from(users).limit(1);
      if (existingUsers.length > 0) {
        console.log('Sample data already exists');
        return;
      }

      // Create sample employer
      const employerId = randomUUID();
      const hashedPassword = await bcrypt.hash("password123", 10);
      
      await this.db.insert(users).values({
        id: employerId,
        username: "employer",
        email: "hr@techcorp.com",
        password: hashedPassword,
        role: "employer",
        companyName: "TechCorp Inc."
      });

      // Create sample job seeker
      const jobSeekerId = randomUUID();
      const jobSeekerPassword = await bcrypt.hash("password123", 10);
      
      await this.db.insert(users).values({
        id: jobSeekerId,
        username: "jobseeker",
        email: "john.doe@example.com",
        password: jobSeekerPassword,
        role: "job_seeker"
      });

      // Create sample jobs
      const sampleJobs = [
        {
          title: "Senior Frontend Developer",
          company: "TechCorp Inc.",
          location: "San Francisco, CA",
          type: "full-time",
          experienceLevel: "senior",
          salaryRange: "$120k - $150k",
          description: "We're looking for a talented frontend developer to join our growing team. You'll work on cutting-edge React applications and collaborate with our design team to create amazing user experiences.",
          requiredSkills: ["React", "TypeScript", "Node.js"],
          employerId: employerId,
          status: "active"
        },
        {
          title: "Full Stack Developer",
          company: "StartupXYZ",
          location: "Remote",
          type: "full-time",
          experienceLevel: "mid",
          salaryRange: "$90k - $130k",
          description: "Join our innovative startup as a full-stack developer. You'll have the opportunity to work across our entire tech stack and help build products that make a real impact.",
          requiredSkills: ["Python", "Django", "PostgreSQL"],
          employerId: employerId,
          status: "active"
        },
        {
          title: "Mobile App Developer",
          company: "AppTech Solutions",
          location: "New York, NY",
          type: "contract",
          experienceLevel: "mid",
          salaryRange: "$80k - $110k",
          description: "We're seeking an experienced mobile developer to create iOS and Android applications. This is a great opportunity to work on consumer-facing apps with millions of users.",
          requiredSkills: ["React Native", "Swift", "Kotlin"],
          employerId: employerId,
          status: "active"
        }
      ];

      await this.db.insert(jobs).values(sampleJobs);

      console.log('Sample data initialized successfully');
    } catch (error) {
      console.log('Sample data already exists or error creating:', error);
    }
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const result = await this.db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await this.db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const result = await this.db.select().from(users).where(eq(users.email, email)).limit(1);
    return result[0];
  }

  async createUser(userData: SignupRequest): Promise<AuthUser> {
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    const userId = randomUUID();
    
    const newUser = {
      id: userId,
      username: userData.email, // Use email as username
      email: userData.email,
      password: hashedPassword,
      role: userData.role,
      companyName: userData.companyName
    };

    await this.db.insert(users).values(newUser);
    
    return {
      id: userId,
      name: userData.name,
      email: userData.email,
      role: userData.role,
      companyName: userData.companyName
    };
  }

  async validateUser(email: string, password: string): Promise<AuthUser | null> {
    const user = await this.getUserByEmail(email);
    if (!user) return null;

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) return null;

    return {
      id: user.id,
      name: user.username, // Using username as name since we don't have a separate name field
      email: user.email,
      role: user.role as "job_seeker" | "employer",
      companyName: user.companyName || undefined
    };
  }

  // Job methods
  async getJobs(filters?: {
    search?: string;
    location?: string;
    type?: string[];
    experienceLevel?: string[];
    salaryRange?: string;
  }): Promise<Job[]> {
    let query = this.db.select().from(jobs).where(eq(jobs.status, "active"));

    // Apply filters
    const conditions = [eq(jobs.status, "active")];

    if (filters?.search) {
      const searchTerm = `%${filters.search}%`;
      conditions.push(
        ilike(jobs.title, searchTerm)
      );
    }

    if (filters?.location) {
      conditions.push(ilike(jobs.location, `%${filters.location}%`));
    }

    if (filters?.type && filters.type.length > 0) {
      conditions.push(inArray(jobs.type, filters.type));
    }

    if (filters?.experienceLevel && filters.experienceLevel.length > 0) {
      conditions.push(inArray(jobs.experienceLevel, filters.experienceLevel));
    }

    const result = await this.db
      .select()
      .from(jobs)
      .where(and(...conditions))
      .orderBy(desc(jobs.postedDate));

    return result;
  }

  async getJob(id: string): Promise<Job | undefined> {
    const result = await this.db.select().from(jobs).where(eq(jobs.id, id)).limit(1);
    return result[0];
  }

  async getJobsByEmployer(employerId: string): Promise<Job[]> {
    const result = await this.db
      .select()
      .from(jobs)
      .where(eq(jobs.employerId, employerId))
      .orderBy(desc(jobs.postedDate));
    return result;
  }

  async createJob(jobData: InsertJob): Promise<Job> {
    const result = await this.db.insert(jobs).values(jobData).returning();
    return result[0];
  }

  async updateJob(id: string, updates: Partial<InsertJob>): Promise<Job | undefined> {
    const result = await this.db
      .update(jobs)
      .set(updates)
      .where(eq(jobs.id, id))
      .returning();
    return result[0];
  }

  async deleteJob(id: string): Promise<boolean> {
    const result = await this.db.delete(jobs).where(eq(jobs.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  // Application methods
  async getApplications(): Promise<Application[]> {
    const result = await this.db
      .select()
      .from(applications)
      .orderBy(desc(applications.appliedDate));
    return result;
  }

  async getApplicationsByJob(jobId: string): Promise<Application[]> {
    const result = await this.db
      .select()
      .from(applications)
      .where(eq(applications.jobId, jobId))
      .orderBy(desc(applications.appliedDate));
    return result;
  }

  async getApplicationsByApplicant(email: string): Promise<Application[]> {
    const result = await this.db
      .select()
      .from(applications)
      .where(eq(applications.applicantEmail, email))
      .orderBy(desc(applications.appliedDate));
    return result;
  }

  async getApplicationsByUser(userId: string): Promise<Application[]> {
    const result = await this.db
      .select()
      .from(applications)
      .where(eq(applications.applicantId, userId))
      .orderBy(desc(applications.appliedDate));
    return result;
  }

  async createApplication(applicationData: InsertApplication): Promise<Application> {
    const result = await this.db.insert(applications).values(applicationData).returning();
    return result[0];
  }

  async updateApplicationStatus(id: string, status: string): Promise<Application | undefined> {
    const result = await this.db
      .update(applications)
      .set({ status })
      .where(eq(applications.id, id))
      .returning();
    return result[0];
  }
}

export const storage = new DrizzleStorage();