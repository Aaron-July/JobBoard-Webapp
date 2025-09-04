import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, jsonb, boolean } from "drizzle-orm/pg-core";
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
  locationType: text("location_type").notNull().default("local"), // local, foreign
  isPremium: text("is_premium").notNull().default("false"), // "true" or "false" for premium jobs
  applyLink: text("apply_link"), // URL to apply for the job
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
  
  // Job seeker profile fields
  headline: text("headline"),
  location: text("location"),
  skills: text("skills").array().default([]),
  resumeUrl: text("resume_url"),
  experienceYears: integer("experience_years"),
  
  // Employer profile fields
  companyLogoUrl: text("company_logo_url"),
  companyWebsite: text("company_website"),
  companyLocation: text("company_location"),
  companyAbout: text("company_about"),
  
  // Subscription fields
  isSubscribed: text("is_subscribed").notNull().default("false"), // "true" or "false" as string
  subscriptionType: text("subscription_type"), // "free", "pro", "enterprise"
  subscriptionExpiresAt: timestamp("subscription_expires_at"),
});

// CMS Tables with Enhanced SEO
export const blogPosts = pgTable("blog_posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  content: text("content").notNull(),
  excerpt: text("excerpt"),
  featuredImage: text("featured_image"),
  status: text("status").notNull().default("draft"), // draft, published, archived
  tags: text("tags").array().default([]),
  // Enhanced SEO fields
  metaTitle: text("meta_title"),
  metaDescription: text("meta_description"),
  metaKeywords: text("meta_keywords"),
  ogTitle: text("og_title"),
  ogDescription: text("og_description"),
  ogImage: text("og_image"),
  canonicalUrl: text("canonical_url"),
  robots: text("robots").default("index,follow"),
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const cmsContent = pgTable("cms_content", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  key: text("key").notNull().unique(), // e.g., "hero_title", "about_description"
  value: text("value").notNull(),
  type: text("type").notNull().default("text"), // text, html, json, image
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const mediaFiles = pgTable("media_files", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  filename: text("filename").notNull(),
  originalName: text("original_name").notNull(),
  mimeType: text("mime_type").notNull(),
  size: integer("size").notNull(),
  url: text("url").notNull(),
  alt: text("alt"),
  uploadedAt: timestamp("uploaded_at").defaultNow(),
});

// Enhanced CMS Authentication Tables
export const devUsers = pgTable("dev_users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("admin"), // admin, author
  twoFactorSecret: text("two_factor_secret"),
  twoFactorEnabled: boolean("two_factor_enabled").default(false),
  lastLoginAt: timestamp("last_login_at"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const devSessions = pgTable("dev_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionToken: text("session_token").notNull().unique(),
  userId: varchar("user_id").references(() => devUsers.id, { onDelete: 'cascade' }),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Content Version Control
export const contentVersions = pgTable("content_versions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  contentId: varchar("content_id").notNull(),
  contentType: text("content_type").notNull(), // blog_post, cms_content, page_section
  version: integer("version").notNull(),
  data: jsonb("data").notNull(),
  authorId: varchar("author_id").references(() => devUsers.id),
  changeDescription: text("change_description"),
  isPublished: boolean("is_published").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Site Pages Management with Enhanced SEO
export const sitePages = pgTable("site_pages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  path: text("path").notNull().unique(),
  title: text("title").notNull(),
  description: text("description"),
  // Enhanced SEO fields
  metaTitle: text("meta_title"),
  metaDescription: text("meta_description"),
  metaKeywords: text("meta_keywords"),
  ogTitle: text("og_title"),
  ogDescription: text("og_description"),
  ogImage: text("og_image"),
  canonicalUrl: text("canonical_url"),
  robots: text("robots").default("index,follow"),
  isActive: boolean("is_active").default(true),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Page Sections
export const pageSections = pgTable("page_sections", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  pageId: varchar("page_id").references(() => sitePages.id, { onDelete: 'cascade' }),
  type: text("type").notNull(), // hero, text, image, video, cta, gallery
  name: text("name").notNull(),
  content: jsonb("content").notNull(),
  sortOrder: integer("sort_order").default(0),
  isVisible: boolean("is_visible").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Audit Log
export const auditLogs = pgTable("audit_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => devUsers.id),
  action: text("action").notNull(), // create, update, delete, login, logout
  resourceType: text("resource_type").notNull(), // blog_post, cms_content, media, page, section
  resourceId: varchar("resource_id"),
  oldData: jsonb("old_data"),
  newData: jsonb("new_data"),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Theme Customization
export const themeSettings = pgTable("theme_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  key: text("key").notNull().unique(), // primary_color, font_family, dark_mode, etc.
  value: text("value").notNull(),
  type: text("type").notNull().default("string"), // string, color, boolean, number
  category: text("category").notNull().default("general"), // colors, typography, layout
  description: text("description"),
  updatedBy: varchar("updated_by").references(() => devUsers.id),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// API Access Tokens
export const apiTokens = pgTable("api_tokens", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  token: text("token").notNull().unique(),
  userId: varchar("user_id").references(() => devUsers.id, { onDelete: 'cascade' }),
  permissions: text("permissions").array().default([]), // read:content, write:content, read:media, etc.
  lastUsedAt: timestamp("last_used_at"),
  expiresAt: timestamp("expires_at"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Content Preview/Staging System
export const contentPreviews = pgTable("content_previews", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  contentType: text("content_type").notNull(), // 'blog_post', 'cms_content', 'page_section', 'media_file'
  contentId: varchar("content_id").notNull(), // ID of the original content
  previewData: jsonb("preview_data").notNull(), // Staged content data
  status: text("status").notNull().default("draft"), // 'draft', 'ready_for_review', 'approved', 'published'
  changesSummary: text("changes_summary"), // Description of what changed
  authorId: varchar("author_id").references(() => devUsers.id),
  reviewerId: varchar("reviewer_id").references(() => devUsers.id),
  scheduledPublishAt: timestamp("scheduled_publish_at"), // For scheduled publishing
  previewUrl: text("preview_url"), // Generated preview URL
  expiresAt: timestamp("expires_at"), // Preview expiration
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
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

// CMS Schemas
export const insertBlogPostSchema = createInsertSchema(blogPosts).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertCmsContentSchema = createInsertSchema(cmsContent).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertMediaFileSchema = createInsertSchema(mediaFiles).omit({
  id: true,
  uploadedAt: true,
});

// Enhanced CMS Schemas
export const insertDevUserSchema = createInsertSchema(devUsers).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertDevSessionSchema = createInsertSchema(devSessions).omit({
  id: true,
  createdAt: true,
});

export const insertContentVersionSchema = createInsertSchema(contentVersions).omit({
  id: true,
  createdAt: true,
});

export const insertSitePageSchema = createInsertSchema(sitePages).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertPageSectionSchema = createInsertSchema(pageSections).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertAuditLogSchema = createInsertSchema(auditLogs).omit({
  id: true,
  createdAt: true,
});

export const insertThemeSettingSchema = createInsertSchema(themeSettings).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertApiTokenSchema = createInsertSchema(apiTokens).omit({
  id: true,
  createdAt: true,
});

export const insertContentPreviewSchema = createInsertSchema(contentPreviews).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Authentication schemas
export const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["job_seeker", "employer"]).default("job_seeker"),
  companyName: z.string().optional()
});

// Profile update schemas
export const jobSeekerProfileSchema = z.object({
  username: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  headline: z.string().min(5, "Headline must be at least 5 characters").optional(),
  location: z.string().min(2, "Location must be at least 2 characters").optional(),
  skills: z.array(z.string()).default([]),
  resumeUrl: z.string().url("Invalid resume URL").optional(),
  experienceYears: z.number().min(0, "Experience years must be 0 or greater").max(50, "Experience years must be 50 or less").optional(),
});

export const employerProfileSchema = z.object({
  username: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  companyName: z.string().min(2, "Company name must be at least 2 characters").optional(),
  companyLogoUrl: z.string().url("Invalid logo URL").optional(),
  companyWebsite: z.string().url("Invalid website URL").optional(),
  companyLocation: z.string().min(2, "Location must be at least 2 characters").optional(),
  companyAbout: z.string().min(10, "About section must be at least 10 characters").optional(),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required")
});

// Enhanced CMS Validation Schemas  
// Support both legacy authentication (password only) and modern authentication (username + password)
export const devLoginSchema = z.union([
  // Legacy authentication - password only
  z.object({
    password: z.string().min(1, "Password is required"),
    twoFactorCode: z.string().optional(),
  }),
  // Modern authentication - username + password
  z.object({
    username: z.string().min(1, "Username is required"),
    password: z.string().min(1, "Password is required"),
    twoFactorCode: z.string().optional(),
  })
]);

export const devUserSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.enum(["admin", "author"]).default("author"),
});

export const pageSchema = z.object({
  name: z.string().min(1, "Page name is required"),
  path: z.string().min(1, "Page path is required").regex(/^[a-z0-9-\/]+$/, "Path must contain only lowercase letters, numbers, hyphens, and slashes"),
  title: z.string().min(1, "Page title is required"),
  description: z.string().optional(),
  // SEO fields
  metaTitle: z.string().max(60, "Meta title should be under 60 characters").optional(),
  metaDescription: z.string().max(160, "Meta description should be under 160 characters").optional(),
  metaKeywords: z.string().optional(),
  ogTitle: z.string().max(60, "OpenGraph title should be under 60 characters").optional(),
  ogDescription: z.string().max(160, "OpenGraph description should be under 160 characters").optional(),
  ogImage: z.string().url("Invalid OpenGraph image URL").optional(),
  canonicalUrl: z.string().url("Invalid canonical URL").optional(),
  robots: z.string().default("index,follow"),
  isActive: z.boolean().default(true),
});

export const sectionSchema = z.object({
  type: z.enum(["hero", "text", "image", "video", "cta", "gallery"]),
  name: z.string().min(1, "Section name is required"),
  content: z.record(z.any()),
  sortOrder: z.number().default(0),
  isVisible: z.boolean().default(true),
});

export const themeSettingSchema = z.object({
  key: z.string().min(1, "Setting key is required"),
  value: z.string().min(1, "Setting value is required"),
  type: z.enum(["string", "color", "boolean", "number"]).default("string"),
  category: z.enum(["colors", "typography", "layout", "general"]).default("general"),
  description: z.string().optional(),
});

export const blogPostSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required").regex(/^[a-z0-9-]+$/, "Slug must contain only lowercase letters, numbers, and hyphens"),
  content: z.string().min(1, "Content is required"),
  excerpt: z.string().optional(),
  featuredImage: z.string().optional(),
  status: z.enum(["draft", "published", "archived"]).default("draft"),
  tags: z.array(z.string()).default([]),
  // Enhanced SEO fields
  metaTitle: z.string().max(60, "Meta title should be under 60 characters").optional(),
  metaDescription: z.string().max(160, "Meta description should be under 160 characters").optional(),
  metaKeywords: z.string().optional(),
  ogTitle: z.string().max(60, "OpenGraph title should be under 60 characters").optional(),
  ogDescription: z.string().max(160, "OpenGraph description should be under 160 characters").optional(),
  ogImage: z.string().url("Invalid OpenGraph image URL").optional(),
  canonicalUrl: z.string().url("Invalid canonical URL").optional(),
  robots: z.string().default("index,follow"),
});

export const cmsContentSchema = z.object({
  key: z.string().min(1, "Key is required"),
  value: z.string().min(1, "Value is required"),
  type: z.enum(["text", "html", "json", "image"]).default("text"),
  description: z.string().optional(),
});

export type InsertJob = z.infer<typeof insertJobSchema>;
export type Job = typeof jobs.$inferSelect;

export type InsertApplication = z.infer<typeof insertApplicationSchema>;
export type Application = typeof applications.$inferSelect;

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// CMS Types
export type InsertBlogPost = z.infer<typeof insertBlogPostSchema>;
export type BlogPost = typeof blogPosts.$inferSelect;

export type InsertCmsContent = z.infer<typeof insertCmsContentSchema>;
export type CmsContent = typeof cmsContent.$inferSelect;

export type InsertMediaFile = z.infer<typeof insertMediaFileSchema>;
export type MediaFile = typeof mediaFiles.$inferSelect;

// Enhanced CMS Types
export type InsertDevUser = z.infer<typeof insertDevUserSchema>;
export type DevUser = typeof devUsers.$inferSelect;

export type InsertDevSession = z.infer<typeof insertDevSessionSchema>;
export type DevSession = typeof devSessions.$inferSelect;

export type InsertContentVersion = z.infer<typeof insertContentVersionSchema>;
export type ContentVersion = typeof contentVersions.$inferSelect;

export type InsertSitePage = z.infer<typeof insertSitePageSchema>;
export type SitePage = typeof sitePages.$inferSelect;

export type InsertPageSection = z.infer<typeof insertPageSectionSchema>;
export type PageSection = typeof pageSections.$inferSelect;

export type InsertAuditLog = z.infer<typeof insertAuditLogSchema>;
export type AuditLog = typeof auditLogs.$inferSelect;

export type InsertThemeSetting = z.infer<typeof insertThemeSettingSchema>;
export type ThemeSetting = typeof themeSettings.$inferSelect;

export type InsertApiToken = z.infer<typeof insertApiTokenSchema>;
export type ApiToken = typeof apiTokens.$inferSelect;

export type InsertContentPreview = z.infer<typeof insertContentPreviewSchema>;
export type ContentPreview = typeof contentPreviews.$inferSelect;

// Authentication types
export type SignupRequest = z.infer<typeof signupSchema>;
export type LoginRequest = z.infer<typeof loginSchema>;

// Profile update types
export type JobSeekerProfileUpdate = z.infer<typeof jobSeekerProfileSchema>;
export type EmployerProfileUpdate = z.infer<typeof employerProfileSchema>;

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "job_seeker" | "employer";
  companyName?: string;
  isSubscribed?: string;
}

export interface AuthResponse {
  user: AuthUser;
  token: string;
}
