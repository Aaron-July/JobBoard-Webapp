# Overview

JobConnect is a comprehensive full-stack job board application with an advanced CMS (Content Management System) built with React, Express, and TypeScript. The platform allows job seekers to search and apply for positions while providing employers with tools to post jobs and manage applications. The application features a modern, responsive interface built with shadcn/ui components and Tailwind CSS.

## CMS Features (Recently Enhanced)

The platform now includes a comprehensive Developer CMS with the following capabilities:

- **Rich Text Editor**: Professional WYSIWYG editor with formatting, lists, links, and media embedding
- **SEO Settings Manager**: Complete meta tags, Open Graph, and structured data management with live previews
- **Global Content Editor**: Edit site-wide content across all pages from one central location
- **Global Search**: Search and edit any content across the entire website
- **Media Management**: Upload, organize, and manage images and documents with preview capabilities
- **Blog Editor Integration**: Enhanced blog editing with rich text, SEO, and media features
- **Developer Dashboard**: Comprehensive 8-tab interface for managing all CMS features
- **Password-Protected Access**: Secure developer-only access via /dev-access route

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite for development and building
- **Routing**: Wouter for client-side routing with separate pages for job seekers and employers
- **State Management**: TanStack Query for server state management with automatic caching and invalidation
- **UI Components**: shadcn/ui component library built on Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with CSS custom properties for theming and responsive design
- **Forms**: React Hook Form with Zod validation for type-safe form handling

## Backend Architecture
- **Runtime**: Node.js with Express.js framework for REST API endpoints
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Storage**: In-memory storage implementation with interface for future database integration
- **Data Validation**: Zod schemas for request/response validation and type safety
- **Development**: Hot reload with Vite middleware integration for full-stack development

## Database Design
- **ORM**: Drizzle ORM configured for PostgreSQL with type-safe queries
- **Schema**: Three main entities - jobs, applications, and users with proper relationships
- **Migrations**: Drizzle Kit for schema migrations and database management
- **Connection**: Neon serverless PostgreSQL for production deployment

## API Structure
- **Jobs API**: Full CRUD operations with filtering by search, location, type, and experience level
- **Applications API**: Create and manage job applications with status tracking
- **Users API**: Basic user management for employers and job seekers
- **Error Handling**: Centralized error middleware with proper HTTP status codes

## Component Architecture
- **Page Components**: Separate views for home (job search) and employer dashboard
- **Feature Components**: Modular components for job cards, search, filters, and forms
- **UI Components**: Reusable shadcn/ui components with consistent styling
- **Layout**: Responsive navigation and consistent page layouts

## Development Workflow
- **Build Process**: Vite for frontend bundling and esbuild for backend compilation
- **Development Server**: Express with Vite middleware for hot reload and API proxy
- **Type Safety**: Shared TypeScript types between frontend and backend
- **Code Organization**: Separate client, server, and shared directories with path aliases

# External Dependencies

## UI and Styling
- **shadcn/ui**: Component library built on Radix UI primitives
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Radix UI**: Headless UI components for accessibility and keyboard navigation
- **Lucide React**: Icon library for consistent iconography

## Data Management
- **TanStack Query**: Server state management with caching and synchronization
- **Drizzle ORM**: Type-safe database ORM for PostgreSQL
- **Zod**: Schema validation library for runtime type checking
- **React Hook Form**: Form state management with validation

## Development Tools
- **Vite**: Frontend build tool with hot module replacement
- **TypeScript**: Static type checking for JavaScript
- **esbuild**: Fast JavaScript bundler for backend compilation
- **Wouter**: Lightweight routing library for React

## Database and Hosting
- **Neon Database**: Serverless PostgreSQL database platform
- **Replit**: Cloud development environment with deployment capabilities