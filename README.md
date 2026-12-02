# Task Manager Web App

A Next.js frontend for managing projects and tasks through a Spring Boot REST API. The application provides authenticated project workspaces, task assignment and status tracking, category management, and separate administration screens for users and roles.

The frontend is backed by the companion [Spring Boot API](https://github.com/jelena-pavkovic/taskmanager_be).

## User experience

### Authentication

- User registration and login

- JWT access-token authentication

- Refresh-token retry when an API request receives a `401` response

- Protected routes for authenticated users

- Admin-only pages for user management

- Logout with local token cleanup

### Projects and tasks

- View projects available to the signed-in user

- Create and delete projects as an administrator

- Open a project workspace and review its tasks

- Create tasks with a title, description, due date, assignee, and optional categories

- Edit task details as an administrator

- Update the status of tasks assigned to the current user

- Delete tasks as an administrator

- Track task status as `TODO`, `IN_PROGRESS`, or `DONE`

### Categories and users

- Browse categories available to authenticated users

- Create and delete categories as an administrator

- Assign multiple categories to a task

- View users, email addresses, and roles

- Edit user details and roles

- Delete users from the administrator panel

## Technology stack

- Next.js 16 with the App Router

- React 19

- JavaScript / JSX

- Axios for API communication

- Tailwind CSS 4

- `react-select` for multi-select task categories

- Spring Boot backend with JWT authentication

## Application routes

| Route | Purpose | Access |
| --- | --- | --- |
| `/` | Redirects to the appropriate entry page | Public |
| `/login` | User login | Public |
| `/register` | User registration | Public |
| `/projects` | Project list and project creation | Authenticated users; creation is admin-only |
| `/projects/:id` | Project tasks and task management | Authenticated users |
| `/categories` | Category list and administration | Authenticated users; changes are admin-only |
| `/admin/users` | User and role administration | Administrators only |

## Backend connection

The Axios client currently points to the local backend at:

```
http://localhost:8080/api
```

This URL is configured in `src/api/axios.js`. Start the companion backend before using the frontend:

```
https://github.com/jelena-pavkovic/taskmanager_be
```

The frontend stores access tokens, the refresh token, and the current user in `localStorage`. When the access token expires, the Axios response interceptor requests a new one and retries the original request. If refreshing fails, the local session is cleared and the user is sent back to `/login`.

## Getting started

### Requirements

- Node.js 18 or newer

- npm

- The Task Manager backend running on `http://localhost:8080`

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/jelena-pavkovic/taskmanager_fe.git
   cd taskmanager_fe
   ```

1. Install dependencies:

   ```bash
   npm install
   ```

1. Start the development server:

   ```bash
   npm run dev
   ```

1. Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm run start
```

## Project structure

```
src/
├── api/                  # Axios client and token handling
├── app/                  # Next.js routes and page components
│   ├── admin/users/      # User administration
│   ├── categories/       # Category management
│   └── projects/         # Project list and task workspace
├── components/           # Navbar, route protection, and shared forms
└── context/              # Authentication context
```

## Related repository

- [Task Manager API](https://github.com/jelena-pavkovic/taskmanager_be) — Spring Boot backend for this application

## Current scope

The frontend is a client for the local REST API and does not provide its own persistence layer. Authentication, project data, tasks, categories, and users are stored and managed by the backend. For deployment, the API base URL should be moved to an environment variable instead of remaining hardcoded in the Axios client.
