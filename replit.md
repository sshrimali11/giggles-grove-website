# Giggles Grove Daycare - Coming Soon Website

## Overview

This is a single-page "Coming Soon" website for Giggles Grove, a children's daycare opening in Franklin, Indiana. The application serves as a pre-launch landing page to collect contact information from interested parents and showcase the business location. The site features a responsive design with a contact form that sends inquiries via email using the Resend API.

**Business Details:**
- Name: Giggles Grove (previously referred to as "Kindercare USA" in original requirements)
- Address: 1130 West Jefferson Street, Suite B & C, Franklin, IN 46131
- Service Area: 10-mile radius of Franklin, IN
- Purpose: Pre-launch landing page with contact form and location information

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18 with TypeScript for type safety and modern component development
- Vite as the build tool and development server for fast HMR (Hot Module Replacement)
- Wouter for lightweight client-side routing
- React Query (@tanstack/react-query) for server state management

**UI Component System:**
- Shadcn UI component library (New York style variant) with Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Component aliases configured for clean imports (@/components, @/lib, @/hooks)
- Custom color scheme emphasizing warm, trustworthy childcare branding

**Design System:**
- Typography: Poppins (headings) and Open Sans (body text) from Google Fonts
- Color palette: Primary blue, secondary green/orange, with neutral backgrounds
- Spacing: Consistent Tailwind spacing units (4, 6, 8, 12, 16, 20, 24)
- Responsive breakpoints: Mobile-first approach with md: breakpoint for desktop
- Design guidelines documented in `design_guidelines.md` focusing on warm professionalism and accessibility

**Page Structure:**
- Single-page application with sections: Header, Hero, Contact Form, Location/Map, Footer
- All components are modular and located in `client/src/components/`
- Example components provided in `client/src/components/examples/` for development/testing

**Form Handling:**
- React Hook Form with Zod validation for type-safe form management
- Toast notifications for user feedback on form submission
- Client-side validation with server-side validation on API endpoint

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript running on Node.js
- RESTful API design pattern
- Single API endpoint: POST /api/contact for form submissions

**Request Processing:**
- Express middleware for JSON parsing with raw body capture
- Request logging middleware for API routes with timing information
- Error handling with appropriate HTTP status codes

**Development vs Production:**
- Vite middleware integration in development for HMR
- Static file serving in production from dist/public
- Environment-based configuration using NODE_ENV

**Email Service Integration:**
- Resend API client for transactional email delivery
- Email sent to: gigglesgrovecorp@gmail.com
- HTML-formatted email templates with form submission data
- Replit Connectors integration for secure credential management

**Data Validation:**
- Zod schemas shared between client and server
- Contact form schema validates: parentName (required), childAge (optional), phone (required), email (required), message (optional)

**Storage Layer:**
- In-memory storage implementation (MemStorage class) for user management
- Interface-based design (IStorage) allowing for future database integration
- Currently includes placeholder user management (not actively used by contact form)

### External Dependencies

**Email Service:**
- **Resend API**: Transactional email service for sending contact form submissions
  - Integration via `resend` npm package
  - Credentials managed through Replit Connectors with hostname-based discovery
  - Authentication using REPL_IDENTITY or WEB_REPL_RENEWAL tokens
  - Configurable "from" email address via connector settings

**Database (Configured but Not Active):**
- **Neon Database**: PostgreSQL database configured via Drizzle ORM
  - Connection via `@neondatabase/serverless` package
  - Schema defined in `shared/schema.ts` with users table
  - Migrations directory configured but database not actively used
  - DATABASE_URL environment variable required for Drizzle configuration

**Third-Party UI Libraries:**
- **Radix UI**: Headless UI components for accessibility (@radix-ui/react-*)
- **Lucide React**: Icon library for UI elements
- **Embla Carousel**: Carousel/slider functionality (configured but not actively used)
- **CMDK**: Command palette component (configured but not actively used)

**Development Tools:**
- **Replit Plugins**: 
  - `@replit/vite-plugin-runtime-error-modal` for error overlay
  - `@replit/vite-plugin-cartographer` for development tooling
  - `@replit/vite-plugin-dev-banner` for development environment indicators

**Map Integration:**
- **Google Maps Embed API**: For displaying business location
  - API Key: AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8 (hardcoded in LocationSection.tsx)
  - Embedded iframe showing 1130 West Jefferson Street, Franklin, IN 46131

**Fonts:**
- **Google Fonts**: Poppins and Open Sans loaded via CDN in index.html

**Build & Type System:**
- TypeScript for static type checking
- ESBuild for server-side bundling in production
- PostCSS with Tailwind CSS and Autoprefixer

**Session Management (Configured but Not Active):**
- `connect-pg-simple` package included for PostgreSQL session store
- Not currently implemented in the application