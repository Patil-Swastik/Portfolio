# Overview

This is a personal portfolio website built as a full-stack application showcasing the work and interests of Swastik Patil, a Computer Engineering student. The application features a modern single-page design with sections for hero introduction, about, skills, projects, and contact functionality. The site demonstrates expertise in web development, design, psychology, esports, and business interests through an interactive and visually appealing interface.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built using **React 18** with **TypeScript** in a single-page application (SPA) architecture. The application uses **Vite** as the build tool for fast development and optimized production builds. Routing is handled by **Wouter**, a minimalist client-side router that provides clean navigation without the overhead of larger routing libraries.

The UI is constructed using **shadcn/ui** components built on top of **Radix UI** primitives, providing accessible and customizable components. **Tailwind CSS** handles all styling with a custom design system featuring CSS custom properties for theming. The design uses a neutral color scheme with CSS variables for consistent theming across components.

State management is handled through **TanStack React Query** for server state and React's built-in hooks for local state. This provides efficient caching, background updates, and error handling for API interactions.

## Backend Architecture
The backend follows a **REST API** pattern built with **Express.js** and **TypeScript**. The server implements a modular route structure with centralized error handling and request logging middleware. The application uses a simple in-memory storage implementation for development, with the architecture designed to easily swap to a database-backed storage system.

API endpoints are organized under the `/api` namespace with proper HTTP status codes and JSON responses. The server includes request timing and response logging for development debugging.

## Data Storage
The application uses **Drizzle ORM** with **PostgreSQL** for the database layer, though currently implements an in-memory storage class for development purposes. The database schema defines tables for users and contact messages with proper TypeScript type inference.

Database migrations are managed through Drizzle Kit, with the schema defined in a shared directory for use across both frontend and backend. The storage interface pattern allows for easy switching between development (in-memory) and production (database) implementations.

## Validation and Type Safety
**Zod** schemas provide runtime validation for all data inputs, particularly for contact form submissions. The schemas integrate with Drizzle for database operations and provide TypeScript type inference throughout the application. Form validation includes proper error messages and client-side feedback.

## Development Workflow
The application supports **hot module replacement (HMR)** in development with Vite handling the frontend build process and **tsx** running the TypeScript backend directly. Production builds bundle the frontend assets and compile the backend to ESM format for deployment.

The monorepo structure separates client, server, and shared code while maintaining type safety across boundaries through path mapping in TypeScript configuration.