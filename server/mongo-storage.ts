import { connectDB, User, Job, Application } from "./database";
import type { 
  Job as JobType, 
  InsertJob, 
  Application as ApplicationType, 
  InsertApplication,
  AuthUser,
  SignupRequest,
  LoginRequest 
} from "@shared/schema";
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<AuthUser | undefined>;
  getUserByEmail(email: string): Promise<AuthUser | undefined>;
  createUser(user: SignupRequest): Promise<AuthUser>;
  validateUser(email: string, password: string): Promise<AuthUser | null>;

  // Job methods
  getJobs(filters?: {
    search?: string;
    location?: string;
    type?: string[];
    experienceLevel?: string[];
    salaryRange?: string;
  }): Promise<JobType[]>;
  getJob(id: string): Promise<JobType | undefined>;
  getJobsByEmployer(employerId: string): Promise<JobType[]>;
  createJob(job: InsertJob): Promise<JobType>;
  updateJob(id: string, updates: Partial<InsertJob>): Promise<JobType | undefined>;
  deleteJob(id: string): Promise<boolean>;

  // Application methods
  getApplications(): Promise<ApplicationType[]>;
  getApplicationsByJob(jobId: string): Promise<ApplicationType[]>;
  getApplicationsByApplicant(email: string): Promise<ApplicationType[]>;
  getApplicationsByUser(userId: string): Promise<ApplicationType[]>;
  createApplication(application: InsertApplication): Promise<ApplicationType>;
  updateApplicationStatus(id: string, status: string): Promise<ApplicationType | undefined>;
}

export class MongoStorage implements IStorage {
  private useInMemory = false;
  private users: Map<string, AuthUser> = new Map();
  private jobs: Map<string, JobType> = new Map();
  private applications: Map<string, ApplicationType> = new Map();
  private userPasswords: Map<string, string> = new Map(); // For in-memory password storage

  constructor() {
    this.init();
  }

  private async init() {
    try {
      await connectDB();
      console.log('Successfully connected to MongoDB');
      await this.initializeSampleData();
    } catch (error) {
      console.log('MongoDB connection failed, falling back to in-memory storage');
      this.useInMemory = true;
      await this.initializeInMemoryData();
    }
  }

  private async initializeSampleData() {
    try {
      // Check if users already exist
      const userCount = await User.countDocuments();
      if (userCount > 0) return;

      // Create sample employer
      const employer = await User.create({
        name: "TechCorp HR",
        email: "hr@techcorp.com",
        password: "password123",
        role: "employer",
        companyName: "TechCorp Inc."
      });

      // Create sample job seeker
      await User.create({
        name: "John Doe",
        email: "john.doe@example.com",
        password: "password123",
        role: "job_seeker"
      });

      // Create sample jobs
      await Job.create({
        title: "Senior Frontend Developer",
        company: "TechCorp Inc.",
        location: "San Francisco, CA",
        type: "full-time",
        experienceLevel: "senior",
        salaryRange: "$120k - $150k",
        description: "We're looking for a talented frontend developer to join our growing team. You'll work on cutting-edge React applications and collaborate with our design team to create amazing user experiences.",
        requiredSkills: ["React", "TypeScript", "Node.js"],
        employerId: employer._id,
        status: "active"
      });

      await Job.create({
        title: "Full Stack Developer",
        company: "StartupXYZ",
        location: "Remote",
        type: "full-time",
        experienceLevel: "mid",
        salaryRange: "$90k - $130k",
        description: "Join our innovative startup as a full-stack developer. You'll have the opportunity to work across our entire tech stack and help build products that make a real impact.",
        requiredSkills: ["Python", "Django", "PostgreSQL"],
        employerId: employer._id,
        status: "active"
      });

      await Job.create({
        title: "Mobile App Developer",
        company: "AppTech Solutions",
        location: "New York, NY",
        type: "contract",
        experienceLevel: "mid",
        salaryRange: "$80k - $110k",
        description: "We're seeking an experienced mobile developer to create iOS and Android applications. This is a great opportunity to work on consumer-facing apps with millions of users.",
        requiredSkills: ["React Native", "Swift", "Kotlin"],
        employerId: employer._id,
        status: "active"
      });
    } catch (error) {
      console.log('Sample data already exists or error creating:', error);
    }
  }

  private async initializeInMemoryData() {
    try {
      // Create sample employer
      const employerId = randomUUID();
      const hashedPassword = await bcrypt.hash("password123", 10);
      
      const employer: AuthUser = {
        id: employerId,
        name: "TechCorp HR",
        email: "hr@techcorp.com",
        role: "employer",
        companyName: "TechCorp Inc."
      };

      this.users.set(employerId, employer);
      this.userPasswords.set(employerId, hashedPassword);

      // Create sample job seeker
      const jobSeekerId = randomUUID();
      const jobSeekerPassword = await bcrypt.hash("password123", 10);
      
      const jobSeeker: AuthUser = {
        id: jobSeekerId,
        name: "John Doe",
        email: "john.doe@example.com",
        role: "job_seeker"
      };

      this.users.set(jobSeekerId, jobSeeker);
      this.userPasswords.set(jobSeekerId, jobSeekerPassword);

      // Create sample jobs
      const job1Id = randomUUID();
      const job1: JobType = {
        id: job1Id,
        title: "Senior Frontend Developer",
        company: "TechCorp Inc.",
        location: "San Francisco, CA",
        type: "full-time",
        experienceLevel: "senior",
        salaryRange: "$120k - $150k",
        description: "We're looking for a talented frontend developer to join our growing team. You'll work on cutting-edge React applications and collaborate with our design team to create amazing user experiences.",
        requiredSkills: ["React", "TypeScript", "Node.js"],
        employerId: employerId,
        status: "active",
        postedDate: new Date()
      };

      const job2Id = randomUUID();
      const job2: JobType = {
        id: job2Id,
        title: "Full Stack Developer",
        company: "StartupXYZ",
        location: "Remote",
        type: "full-time",
        experienceLevel: "mid",
        salaryRange: "$90k - $130k",
        description: "Join our innovative startup as a full-stack developer. You'll have the opportunity to work across our entire tech stack and help build products that make a real impact.",
        requiredSkills: ["Python", "Django", "PostgreSQL"],
        employerId: employerId,
        status: "active",
        postedDate: new Date()
      };

      const job3Id = randomUUID();
      const job3: JobType = {
        id: job3Id,
        title: "Mobile App Developer",
        company: "AppTech Solutions",
        location: "New York, NY",
        type: "contract",
        experienceLevel: "mid",
        salaryRange: "$80k - $110k",
        description: "We're seeking an experienced mobile developer to create iOS and Android applications. This is a great opportunity to work on consumer-facing apps with millions of users.",
        requiredSkills: ["React Native", "Swift", "Kotlin"],
        employerId: employerId,
        status: "active",
        postedDate: new Date()
      };

      this.jobs.set(job1Id, job1);
      this.jobs.set(job2Id, job2);
      this.jobs.set(job3Id, job3);
    } catch (error) {
      console.log('Error creating in-memory sample data:', error);
    }
  }

  // User methods
  async getUser(id: string): Promise<AuthUser | undefined> {
    if (this.useInMemory) {
      return this.users.get(id);
    }

    try {
      const user = await User.findById(id).select('-password');
      if (!user) return undefined;
      
      return {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
        companyName: user.companyName
      };
    } catch (error) {
      console.error('Error getting user:', error);
      return undefined;
    }
  }

  async getUserByEmail(email: string): Promise<AuthUser | undefined> {
    if (this.useInMemory) {
      return Array.from(this.users.values()).find(user => user.email === email);
    }

    try {
      const user = await User.findOne({ email }).select('-password');
      if (!user) return undefined;
      
      return {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
        companyName: user.companyName
      };
    } catch (error) {
      console.error('Error getting user by email:', error);
      return undefined;
    }
  }

  async createUser(userData: SignupRequest): Promise<AuthUser> {
    if (this.useInMemory) {
      const id = randomUUID();
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      
      const user: AuthUser = {
        id,
        name: userData.name,
        email: userData.email,
        role: userData.role,
        companyName: userData.companyName
      };

      this.users.set(id, user);
      this.userPasswords.set(id, hashedPassword);
      return user;
    }

    try {
      const user = await User.create(userData);
      return {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
        companyName: user.companyName
      };
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  }

  async validateUser(email: string, password: string): Promise<AuthUser | null> {
    if (this.useInMemory) {
      const user = Array.from(this.users.values()).find(user => user.email === email);
      if (!user) return null;
      
      const hashedPassword = this.userPasswords.get(user.id);
      if (!hashedPassword) return null;
      
      const isMatch = await bcrypt.compare(password, hashedPassword);
      if (!isMatch) return null;
      
      return user;
    }

    try {
      const user = await User.findOne({ email });
      if (!user) return null;
      
      const isMatch = await user.comparePassword(password);
      if (!isMatch) return null;
      
      return {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
        companyName: user.companyName
      };
    } catch (error) {
      console.error('Error validating user:', error);
      return null;
    }
  }

  // Job methods
  async getJobs(filters?: {
    search?: string;
    location?: string;
    type?: string[];
    experienceLevel?: string[];
    salaryRange?: string;
  }): Promise<JobType[]> {
    if (this.useInMemory) {
      let jobs = Array.from(this.jobs.values()).filter(job => job.status === "active");

      if (filters) {
        if (filters.search) {
          const searchLower = filters.search.toLowerCase();
          jobs = jobs.filter(job => 
            job.title.toLowerCase().includes(searchLower) ||
            job.company.toLowerCase().includes(searchLower) ||
            job.description.toLowerCase().includes(searchLower) ||
            job.requiredSkills.some(skill => skill.toLowerCase().includes(searchLower))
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

    try {
      let query: any = { status: "active" };

      if (filters) {
        if (filters.search) {
          query.$or = [
            { title: { $regex: filters.search, $options: 'i' } },
            { company: { $regex: filters.search, $options: 'i' } },
            { description: { $regex: filters.search, $options: 'i' } },
            { requiredSkills: { $in: [new RegExp(filters.search, 'i')] } }
          ];
        }

        if (filters.location) {
          query.location = { $regex: filters.location, $options: 'i' };
        }

        if (filters.type && filters.type.length > 0) {
          query.type = { $in: filters.type };
        }

        if (filters.experienceLevel && filters.experienceLevel.length > 0) {
          query.experienceLevel = { $in: filters.experienceLevel };
        }
      }

      const jobs = await Job.find(query).sort({ createdAt: -1 });
      return jobs.map(job => this.transformJob(job));
    } catch (error) {
      console.error('Error getting jobs:', error);
      return [];
    }
  }

  async getJob(id: string): Promise<JobType | undefined> {
    if (this.useInMemory) {
      return this.jobs.get(id);
    }

    try {
      const job = await Job.findById(id);
      return job ? this.transformJob(job) : undefined;
    } catch (error) {
      console.error('Error getting job:', error);
      return undefined;
    }
  }

  async getJobsByEmployer(employerId: string): Promise<JobType[]> {
    if (this.useInMemory) {
      return Array.from(this.jobs.values())
        .filter(job => job.employerId === employerId)
        .sort((a, b) => new Date(b.postedDate!).getTime() - new Date(a.postedDate!).getTime());
    }

    try {
      const jobs = await Job.find({ employerId }).sort({ createdAt: -1 });
      return jobs.map(job => this.transformJob(job));
    } catch (error) {
      console.error('Error getting jobs by employer:', error);
      return [];
    }
  }

  async createJob(jobData: InsertJob): Promise<JobType> {
    if (this.useInMemory) {
      const id = randomUUID();
      const newJob: JobType = {
        ...jobData,
        id,
        postedDate: new Date()
      };
      this.jobs.set(id, newJob);
      return newJob;
    }

    try {
      const job = await Job.create(jobData);
      return this.transformJob(job);
    } catch (error) {
      console.error('Error creating job:', error);
      throw error;
    }
  }

  async updateJob(id: string, updates: Partial<InsertJob>): Promise<JobType | undefined> {
    if (this.useInMemory) {
      const job = this.jobs.get(id);
      if (!job) return undefined;
      
      const updatedJob = { ...job, ...updates };
      this.jobs.set(id, updatedJob);
      return updatedJob;
    }

    try {
      const job = await Job.findByIdAndUpdate(id, updates, { new: true });
      return job ? this.transformJob(job) : undefined;
    } catch (error) {
      console.error('Error updating job:', error);
      return undefined;
    }
  }

  async deleteJob(id: string): Promise<boolean> {
    if (this.useInMemory) {
      return this.jobs.delete(id);
    }

    try {
      const result = await Job.findByIdAndDelete(id);
      return !!result;
    } catch (error) {
      console.error('Error deleting job:', error);
      return false;
    }
  }

  // Application methods
  async getApplications(): Promise<ApplicationType[]> {
    if (this.useInMemory) {
      return Array.from(this.applications.values())
        .sort((a, b) => new Date(b.appliedDate!).getTime() - new Date(a.appliedDate!).getTime());
    }

    try {
      const applications = await Application.find().sort({ createdAt: -1 });
      return applications.map(app => this.transformApplication(app));
    } catch (error) {
      console.error('Error getting applications:', error);
      return [];
    }
  }

  async getApplicationsByJob(jobId: string): Promise<ApplicationType[]> {
    if (this.useInMemory) {
      return Array.from(this.applications.values())
        .filter(app => app.jobId === jobId)
        .sort((a, b) => new Date(b.appliedDate!).getTime() - new Date(a.appliedDate!).getTime());
    }

    try {
      const applications = await Application.find({ jobId }).sort({ createdAt: -1 });
      return applications.map(app => this.transformApplication(app));
    } catch (error) {
      console.error('Error getting applications by job:', error);
      return [];
    }
  }

  async getApplicationsByApplicant(email: string): Promise<ApplicationType[]> {
    if (this.useInMemory) {
      return Array.from(this.applications.values())
        .filter(app => app.applicantEmail === email)
        .sort((a, b) => new Date(b.appliedDate!).getTime() - new Date(a.appliedDate!).getTime());
    }

    try {
      const applications = await Application.find({ applicantEmail: email }).sort({ createdAt: -1 });
      return applications.map(app => this.transformApplication(app));
    } catch (error) {
      console.error('Error getting applications by applicant:', error);
      return [];
    }
  }

  async getApplicationsByUser(userId: string): Promise<ApplicationType[]> {
    if (this.useInMemory) {
      return Array.from(this.applications.values())
        .filter(app => app.applicantId === userId)
        .sort((a, b) => new Date(b.appliedDate!).getTime() - new Date(a.appliedDate!).getTime());
    }

    try {
      const applications = await Application.find({ applicantId: userId }).sort({ createdAt: -1 });
      return applications.map(app => this.transformApplication(app));
    } catch (error) {
      console.error('Error getting applications by user:', error);
      return [];
    }
  }

  async createApplication(applicationData: InsertApplication): Promise<ApplicationType> {
    if (this.useInMemory) {
      const id = randomUUID();
      const newApplication: ApplicationType = {
        ...applicationData,
        id,
        appliedDate: new Date()
      };
      this.applications.set(id, newApplication);
      return newApplication;
    }

    try {
      const application = await Application.create(applicationData);
      return this.transformApplication(application);
    } catch (error) {
      console.error('Error creating application:', error);
      throw error;
    }
  }

  async updateApplicationStatus(id: string, status: string): Promise<ApplicationType | undefined> {
    if (this.useInMemory) {
      const application = this.applications.get(id);
      if (!application) return undefined;
      
      const updatedApplication = { ...application, status };
      this.applications.set(id, updatedApplication);
      return updatedApplication;
    }

    try {
      const application = await Application.findByIdAndUpdate(id, { status }, { new: true });
      return application ? this.transformApplication(application) : undefined;
    } catch (error) {
      console.error('Error updating application status:', error);
      return undefined;
    }
  }

  // Helper methods to transform MongoDB documents to expected types
  private transformJob(job: any): JobType {
    return {
      id: job._id.toString(),
      title: job.title,
      company: job.company,
      location: job.location,
      type: job.type,
      experienceLevel: job.experienceLevel,
      salaryRange: job.salaryRange,
      description: job.description,
      requiredSkills: job.requiredSkills,
      status: job.status,
      employerId: job.employerId.toString(),
      postedDate: job.createdAt
    };
  }

  private transformApplication(application: any): ApplicationType {
    return {
      id: application._id.toString(),
      jobId: application.jobId.toString(),
      applicantName: application.applicantName,
      applicantEmail: application.applicantEmail,
      applicantPhone: application.applicantPhone,
      resumeUrl: application.resumeUrl,
      coverLetter: application.coverLetter,
      portfolioUrl: application.portfolioUrl,
      status: application.status,
      appliedDate: application.createdAt
    };
  }
}

export const storage = new MongoStorage();