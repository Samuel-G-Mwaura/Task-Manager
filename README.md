# Task Manager

A modern task management application built with Next.js, React, and TypeScript. This application fetches and displays tasks from an external API, providing a clean interface to view task details including subject, description, status, and priority.

## Current State

The application has evolved from early development to a functional task management system with full CRUD (Create, Read, Update, Delete) capabilities:

### Features
- **Task Listing**: Displays a paginated list of tasks fetched from the API in a responsive grid layout (1 column on mobile, 2 columns on tablet and desktop)
- **Task Details**: Shows task subject, description, status (open/in_progress/closed), and priority (high/normal/low) with color-coded badges
- **Task Creation**: Create new tasks with subject, description, priority, and optional due date
- **Task Editing**: Update existing task details including subject, description, priority, and due date
- **Task Deletion**: Remove tasks with confirmation dialog to prevent accidental deletion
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

### Task Management Features

The application now supports full CRUD (Create, Read, Update, Delete) operations for tasks:

#### Create Task
- **Endpoint**: `POST /tasks`
- **Functionality**: Allows users to create new tasks with subject, description, priority, and optional due date
- **UI**: Accessible via "Create Task" button in the header
- **Form Fields**: Subject (required), Description (required), Priority (low/normal/high), Due Date (optional)
- **Success Notification**: "You have created task successfully"

#### Update Task
- **Endpoint**: `PATCH /tasks/{id}`
- **Functionality**: Enables editing of existing task details including subject, description, priority, and due date
- **UI**: Accessible via edit icon (pencil) on each task card
- **Form Fields**: Same as create task, pre-filled with existing values
- **Success Notification**: "You have updated task successfully"

#### Delete Task
- **Endpoint**: `DELETE /tasks/{id}`
- **Functionality**: Allows removal of tasks with confirmation dialog to prevent accidental deletion
- **UI**: Accessible via trash icon on each task card
- **Confirmation**: Requires user confirmation before deletion
- **Success Notification**: "You have deleted task successfully"

### Future Enhancements
- Advanced filtering and sorting
- Real-time updates
- Improved UI/UX with better components
- Task categories and tags
- Enhanced due date management with reminders

This application now provides a comprehensive task management system with full CRUD operations, offering users the ability to create, read, update, and delete tasks with a clean and responsive user interface.