# AI Product Manager Portfolio

## Overview

This is a modern portfolio website for an AI Product Manager built with React, TypeScript, Express, and PostgreSQL. The application showcases professional experience through case studies, personal projects, writing/articles, and contact functionality. It features a clean, responsive design using shadcn/ui components and Tailwind CSS.

The portfolio highlights expertise in AI/ML product development, cross-functional leadership, and data-driven decision making across fintech, healthcare, and e-commerce domains.

## Recent Changes

### January 2025
- **Hero Section Update**: Updated hero description to reflect current role at Cigna Group
  - Changed from "Lead Product Manager" to "Senior Product Manager"
  - Added Cigna Group details: CDP personalization stack, 10mn+ customer data, 500k+ campaigns/month
  - Moved Crayon Data to prior experience with complete achievement highlights
- **Testimonials Section Removal**: Removed "What People Say" testimonials section from portfolio
  - Deleted testimonials.tsx component file
  - Removed component import and usage from home.tsx
  - Streamlined portfolio to focus on factual achievements and published work
- **Experience Timeline Update**: Comprehensive update with complete work history from resume
  - Updated current role: Senior Product Manager at The Cigna Group (July 2025 - Present)
  - Added complete Crayon Data progression: PM → Senior PM → Lead PM (Nov 2019 - June 2025)
  - Added Mintel India: Consumer Research & Data Analytics Manager (Mar 2018 - Nov 2019)
  - Added Nielsen: Consumer Insights (FMCG) Manager (June 2016 - July 2017)
  - Added Kantar (IMRB): Account Manager (Mar 2013 - June 2016)
  - Added Infosys: Associate Consultant (Apr 2012 - Jan 2013)
  - Updated About Me section to reflect current Cigna role and complete career achievements
  - Updated resume download to latest version
- **Impact Metrics Animation Enhancement**: Improved the Impact at Scale section counter animations
  - Reduced animation duration from 2.5s to 1.5s for faster, snappier feel
  - Synchronized all four metric counters to start and complete simultaneously
  - Added color transition: counters change from purple to dark green when reaching final values
  - Color change provides clear visual feedback that metrics have completed
- **Case Studies Update**: Updated first case study with actual project from Crayon Data
  - Replaced "AI-Powered Fraud Detection Platform" with "Offer Data Processing Agent"
  - Category: e-commerce, Timeframe: 2024
  - Challenge: Manual data ingestion from merchant partners (Excel, PDF, emails) taking ~2 weeks with errors
  - Solution: Agentic workflow using GPT-4, Vision AI, OCR for automated data processing
  - Impact: Reduced time to publish offers from ~2 weeks to 1 day
  - Technologies: GPT-4, Vision AI, OCR, FastAPI, PostgreSQL, Vector DB, NLP
  - Updated case study image with actual workflow diagram showing the data processing pipeline
  - Technical implementation: Created asset import mapping system to properly serve images through Vite
- **Hero Section Cleanup**: Removed duplicate floating metric boxes
  - Removed 4 glass-effect metric cards (22M+ customers, $400M+ revenue, 13+ years, 45% time reduction)
  - Metrics remain in "Impact at Scale" section to avoid duplication
  - Cleaner hero layout with better focus on CTA buttons and profile
- **Personal Projects Update**: Replaced placeholder with actual projects
  - Added Networking Ninja: LinkedIn post writing tool to demonstrate domain authority
    - Live URL: https://astra-careers.lovable.app/
    - GitHub: https://github.com/rajeshd1311/astra-careers
    - Technologies placeholder (to be added later)
- **Personal Projects Addition**: Added ArXiv automation project to portfolio
  - Project: "ArXiv Top25 AI papers Daily Digest" - automated AI research paper summarization
  - Links to live Replit workflow
  - Enhanced UI to gracefully handle projects without technology stacks
  - Technologies section conditionally renders only when present
  - Added comprehensive tech stack: Mastra, OpenAI GPT-4, Inngest, ArXiv API, PostgreSQL, SendGrid, TypeScript
- **Writing Section Enhancement**: Replaced placeholder articles with real published content
  - Added Medium article: "From Random to Reliable: The Final Step to Actually Trusting AI" (Sep 14, 2025)
  - Added Medium article: "Platforms vs Products: Understanding the Key Differences and the Journey to Scale" (Oct 29, 2025)
  - Added Medium article: "Different Types of Digital Platforms" (Nov 5, 2024)
  - Implemented platform badges (Medium/LinkedIn) to distinguish content sources
  - Added working external links to published articles
  - Updated Medium profile link to correct handle: @rajeshdutta
  - Fixed article link functionality using window.open() for better cross-browser compatibility
- **Footer Update**: Updated copyright year from 2024 to 2025

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript in SPA (Single Page Application) mode
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Framework**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **Forms**: React Hook Form with Zod validation
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js REST API
- **Language**: TypeScript with ESM modules
- **Database Layer**: Drizzle ORM with PostgreSQL
- **Session Storage**: PostgreSQL-backed sessions using connect-pg-simple
- **Development**: Hot module replacement via Vite middleware in development
- **Production**: Static file serving with API routes

### Data Storage
- **Primary Database**: PostgreSQL with Neon serverless driver
- **Schema Management**: Drizzle Kit for migrations and schema changes
- **Tables**: 
  - `contacts` - Contact form submissions
  - `case_studies` - Professional case study portfolio items
  - `personal_projects` - Side projects and experiments
- **Validation**: Zod schemas for runtime type checking and API validation

### Development vs Production Strategy
The application uses a dual storage approach:
- **Development**: In-memory storage with sample data for rapid development
- **Production**: PostgreSQL database for persistent data storage
- **Data Structure**: Shared TypeScript interfaces ensure consistency between storage implementations

### Authentication and Authorization
Currently implements a simple contact form without authentication. The architecture supports future extension to include user authentication and role-based access control for admin features.

## External Dependencies

### Core Framework Dependencies
- **@tanstack/react-query** - Server state management and caching
- **wouter** - Lightweight React router
- **react-hook-form** - Form state management
- **@hookform/resolvers** - Form validation resolvers

### Database and Validation
- **drizzle-orm** - Type-safe database ORM
- **drizzle-kit** - Database migrations and introspection
- **@neondatabase/serverless** - PostgreSQL serverless driver
- **drizzle-zod** - Zod integration for Drizzle schemas
- **zod** - Runtime type validation

### UI and Styling
- **@radix-ui/react-*** - Accessible UI component primitives
- **tailwindcss** - Utility-first CSS framework
- **class-variance-authority** - Component variant management
- **clsx** - Conditional className utility
- **lucide-react** - Icon library

### Development Tools
- **vite** - Build tool and development server
- **typescript** - Static type checking
- **@replit/vite-plugin-runtime-error-modal** - Development error overlay
- **@replit/vite-plugin-cartographer** - Replit-specific development tooling

### Utility Libraries
- **date-fns** - Date manipulation and formatting
- **nanoid** - Unique ID generation
- **embla-carousel-react** - Carousel component functionality

The application is designed to be deployed on Replit with PostgreSQL database provisioning, but can be adapted to other platforms with minimal configuration changes.