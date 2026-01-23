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
- **Status Management**: Full task lifecycle management with start/stop progress, close, and reopen functionality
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

#### Status Management

The application provides comprehensive task status management with the following operations:

##### Start Progress
- **Endpoint**: `POST /tasks/{id}/start_progress`
- **Functionality**: Transitions a task from "open" to "in_progress" status
- **UI**: Available as "Start Progress" button on open tasks
- **Success Notification**: "Task [subject] progress started"
- **Status Change**: Updates task status to "in_progress"

##### Stop Progress
- **Endpoint**: `POST /tasks/{id}/stop_progress`
- **Functionality**: Transitions a task from "in_progress" back to "open" status
- **UI**: Available as "Stop Progress" button on in_progress tasks
- **Success Notification**: "Task [subject] progress stopped"
- **Status Change**: Updates task status to "open"

##### Close Task
- **Endpoint**: `POST /tasks/{id}/close`
- **Functionality**: Marks a task as completed by setting status to "closed"
- **UI**: Available as "Close" button on all non-closed tasks
- **Success Notification**: "Task [subject] closed"
- **Status Change**: Updates task status to "closed"
- **Visibility**: Button becomes invisible when task is already closed

##### Reopen Task
- **Endpoint**: `POST /tasks/{id}/reopen`
- **Functionality**: Reopens a closed task by setting status back to "open"
- **UI**: Available as "Reopen" button on closed tasks
- **Success Notification**: "Task [subject] reopened"
- **Status Change**: Updates task status to "open"


This application now provides a comprehensive task management system with full CRUD operations and advanced status management, offering users the ability to create, read, update, and delete tasks, as well as manage task lifecycle through start/stop progress, close, and reopen operations with a clean and responsive user interface.