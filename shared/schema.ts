import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const jobs = pgTable("jobs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  company: text("company").notNull(),
  location: text("location").notNull(),
  type: text("type").notNull(), // full-time, part-time, contract, remote
  experienceLevel: text("experience_level").notNull(), // entry, mid, senior, executive
  salaryRange: text("salary_range"),
  description: text("description").notNull(),
  requiredSkills: text("required_skills").array().default([]),
  status: text("status").notNull().default("active"), // active, draft, closed
  postedDate: timestamp("posted_date").defaultNow(),
  employerId: varchar("employer_id").notNull(),
});

export const applications = pgTable("applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  jobId: varchar("job_id").notNull(),
  applicantId: varchar("applicant_id"), // for authenticated users
  applicantName: text("applicant_name").notNull(),
  applicantEmail: text("applicant_email").notNull(),
  applicantPhone: text("applicant_phone"),
  resumeUrl: text("resume_url"),
  coverLetter: text("cover_letter"),
  portfolioUrl: text("portfolio_url"),
  appliedDate: timestamp("applied_date").defaultNow(),
  status: text("status").notNull().default("pending"), // pending, reviewed, accepted, rejected
});

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("jobseeker"), // jobseeker, employer
  email: text("email").notNull().unique(),
  companyName: text("company_name"), // for employers
});

export const insertJobSchema = createInsertSchema(jobs).omit({
  id: true,
  postedDate: true,
});

export const insertApplicationSchema = createInsertSchema(applications).omit({
  id: true,
  appliedDate: true,
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
});

// Authentication schemas
export const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["job_seeker", "employer"]).default("job_seeker"),
  companyName: z.string().optional()
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required")
});

export type InsertJob = z.infer<typeof insertJobSchema>;
export type Job = typeof jobs.$inferSelect;

export type InsertApplication = z.infer<typeof insertApplicationSchema>;
export type Application = typeof applications.$inferSelect;

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Authentication types
export type SignupRequest = z.infer<typeof signupSchema>;
export type LoginRequest = z.infer<typeof loginSchema>;

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "job_seeker" | "employer";
  companyName?: string;
}

export interface AuthResponse {
  user: AuthUser;
  token: string;
}
