Project Overview
Team Task Manager is a full-stack web application where users can create projects, assign tasks, and track progress with role-based access control 

Key Features

1. Authentication (Signup/Login)
   - JWT-based authentication
   - Secure password hashing with bcryptjs
   - Role-based access (Admin / Member)

2. Project Management
   - Admin can create and delete projects
   - Admin can add members to projects
   - Members can view their assigned projects

3. Task Management
   - Admin can create, assign, and delete tasks
   - Tasks have Title, Description, Priority, Status, Due Date
   - Members can update status of their assigned tasks

4. Dashboard
   - Total Tasks count
   - Todo / In Progress / Done / Overdue stats
   - Real-time task overview

Tech Stack

 Backend
- Node.js
- Express.js
- Prisma ORM
- PostgreSQL (Neon DB)
- JWT Authentication
- bcryptjs

Frontend
- HTML, CSS, JavaScript (Vanilla)
- Responsive UI
- Deployment
- Render.com (Live hosting)
- Neon.tech (PostgreSQL database)
- GitHub (Version control)

API Endpoints

Auth
- POST /api/auth/register - Register new user
- POST /api/auth/login - Login user
- GET /api/auth/me - Get current user

Projects
- GET /api/projects - Get all projects
- POST /api/projects - Create project (Admin only)
- POST /api/projects/:id/members - Add member (Admin only)
- DELETE /api/projects/:id - Delete project (Admin only)

Tasks
- GET /api/tasks - Get all tasks
- POST /api/tasks - Create task (Admin only)
- PUT /api/tasks/:id - Update task
- DELETE /api/tasks/:id - Delete task (Admin only)

Role-Based Access Control

Admin
- Create/delete projects
- Add members to projects
- Create/assign/delete tasks
- View all tasks and projects

Member
- View assigned projects
- View assigned tasks
- Update status of own tasks only

How to Run Locally

1. Clone the repository:
   git clone https://github.com/vaishnaviraut12/team-task-manager

2. Install dependencies:
   npm install

3. Set up .env file:
   DATABASE_URL=your_neon_connection_string
   JWT_SECRET=supersecretkey123
   PORT=5000

4. Generate Prisma client:
   npx prisma generate

5. Push database schema:
   npx prisma db push

6. Start server:
   node server.js

7. Open browser: http://localhost:5000

Test Credentials

Admin:
- Email: admin2@test.com
- Password: admin123

Developer
Vaishnavi Purushottam Raut
Email: vaishnaviraut1702@gmail.com
