# Task Manager

A modern task management application built with Next.js, React, and TypeScript. This application fetches and displays tasks from an external API, providing a clean interface to view task details including subject, description, status, and priority.

## Current State

The application is in its early development phase with the following implemented features:

### Features
- **Task Listing**: Displays a paginated list of tasks fetched from the API in a responsive grid layout (1 column on mobile, 2 columns on tablet and desktop)
- **Task Details**: Shows task subject, description, status (open/in_progress/closed), and priority (high/normal/low) with color-coded badges
- **Loading States**: Basic loading indicator while fetching data
- **Error Handling**: Displays error messages if API requests fail
- **Pagination Support**: Supports page-based navigation for task lists
- **Responsive Design**: Mobile-first approach with adaptive layouts for different screen sizes

### Technical Implementation
- **Frontend Framework**: Next.js 16 with App Router
- **UI Library**: React 19
- **Styling**: Tailwind CSS v4
- **Data Fetching**: TanStack React Query for efficient API calls and caching
- **Type Safety**: Full TypeScript implementation with custom type definitions
- **Icons**: Lucide React for UI icons


### API Integration
- **Base URL**: https://task.quatrixglobal.com
- **Endpoint**: `/tasks?page={page}`
- **Response Format**: Paginated tasks with metadata (page, per_page, total)

### Dependencies
- **Core**: Next.js, React, React DOM
- **Data Management**: @tanstack/react-query
- **Styling**: Tailwind CSS, class-variance-authority, clsx, tailwind-merge
- **Icons**: lucide-react
- **Development**: TypeScript, ESLint, PostCSS

### Setup and Installation
1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Run the development server:
   ```bash
   pnpm dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Future Enhancements
- Task creation and editing functionality
- Advanced filtering and sorting
- Real-time updates
- Improved UI/UX with better components
- Task categories and tags
- Due date management

This application serves as a foundation for a comprehensive task management system, currently focused on read-only task display with plans for full CRUD operations.