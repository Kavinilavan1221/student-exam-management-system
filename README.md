# Student Examination Management Portfolio

Full-stack Student Examination Management System with CRUD functionality.

## Project Structure

```
student-exam-portfolio/
├── package.json (root)
├── backend/
│   ├── package.json
│   ├── server.js
│   ├── routes/
│   │   └── projects.routes.js
│   └── data/
│       └── projects.store.js
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── App.css
        └── api/
            └── projects.api.js
```

## Setup Instructions

### Step 1: Navigate to Project Directory
```bash
cd student-exam-portfolio
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install root dependencies and set up the workspace. Then install all dependencies:
```bash
npm run install-all
```

### Step 3: Start Development Servers
```bash
npm run dev
```

This command will start both backend and frontend servers concurrently.

## Available Scripts

From the root directory:

- `npm run dev` - Start both backend and frontend servers
- `npm run backend` - Start only the backend server (port 5000)
- `npm run frontend` - Start only the frontend server (port 5173)
- `npm run install-all` - Install dependencies in all directories

## API Endpoints

Base URL: `http://localhost:5000/api`

### Projects
- `GET /projects` - Get all projects
- `GET /projects/:id` - Get project by ID
- `POST /projects` - Create new project
- `PUT /projects/:id` - Update project
- `DELETE /projects/:id` - Delete project

## Technology Stack

### Backend
- Node.js
- Express.js
- CORS enabled
- ESM module system
- In-memory storage

### Frontend
- React 18
- Vite
- Axios for API calls
- CSS3 with responsive design

## Features

- Create examination projects with title, subject, score, date, and description
- View all projects in a grid layout
- Edit existing projects
- Delete projects with confirmation
- Real-time API integration
- Responsive design
- Clean, modern UI

## Default Projects

The system comes with 3 sample projects for demonstration:
1. Web Development Fundamentals - Score: 85
2. Database Design - Score: 92
3. Data Structures - Score: 78

## Running the Application

After running `npm run dev`, open your browser and navigate to:
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000/api`

## Notes

- No database required (in-memory storage)
- No authentication implemented
- No TypeScript
- All data is reset when the server restarts
- CORS is enabled for localhost development
