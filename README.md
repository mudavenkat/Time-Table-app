# Time-Table Finder

A full-stack application for managing and searching academic timetables. Built with React frontend and Node.js/Express backend.

## Features

### Frontend
- Modern React 18 with Vite
- Tailwind CSS for styling
- React Router for navigation
- Context API for state management
- Search timetable by branch or faculty
- Admin dashboard for CRUD operations
- Responsive design

### Backend
- Express.js RESTful API
- MongoDB with Mongoose
- JWT-based authentication
- Complete CRUD operations
- Search functionality

## Tech Stack

**Frontend:**
- React 18.3.1
- React Router 7.8.2
- Tailwind CSS 3.4.1
- Lucide React icons
- Vite 7.1.3

**Backend:**
- Node.js
- Express 4.18.2
- MongoDB with Mongoose 8.0.3
- JWT authentication
- CORS enabled

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Time-Table-Finder
```

2. Install frontend dependencies:
```bash
npm install
```

3. Install backend dependencies:
```bash
cd backend
npm install
```

4. Set up environment variables:

Frontend (create `.env` in root):
```
VITE_API_URL=http://localhost:5000/api
```

Backend (create `backend/.env` or copy from `backend/env.example`):
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/timetable
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
DEFAULT_ADMIN_USERNAME=admin
DEFAULT_ADMIN_PASSWORD=admin123
```

## Running the Application

### Start MongoDB
Make sure MongoDB is running on your system.

### Start Backend Server
```bash
cd backend
npm run dev
```

The backend will run on `http://localhost:5000`

### Start Frontend
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## Usage

1. Open the application in your browser at `http://localhost:5173`
2. Search for timetables using the homepage
3. Login as admin at `/admin/login` (default: admin/admin123)
4. Access admin dashboard to manage faculties, subjects, branches, and timetable entries

## Project Structure

```
Time-Table-Finder/
├── backend/                 # Backend API
│   ├── models/            # Database models
│   ├── routes/           # API routes
│   ├── middleware/       # Auth middleware
│   └── server.js         # Express server
├── src/                   # Frontend source
│   ├── components/       # React components
│   ├── contexts/         # React contexts
│   ├── services/         # API service
│   └── App.jsx           # Main app component
└── package.json          # Frontend dependencies
```

## API Documentation

See `backend/README.md` for complete API documentation.

## License

ISC
