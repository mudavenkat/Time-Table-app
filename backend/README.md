# Time-Table Finder Backend

Backend API for the Time-Table Finder application built with Node.js, Express, and MongoDB.

## Features

- RESTful API for timetable management
- JWT-based authentication
- MongoDB database with Mongoose
- Complete CRUD operations for:
  - Faculties
  - Subjects
  - Branches
  - Timetable Entries
- Search functionality by branch, faculty, and day

## Setup

1. Install dependencies:
```bash
npm install
```

2. Make sure MongoDB is running on your system or use MongoDB Atlas.

3. Copy the environment file:
```bash
cp env.example .env
```

4. Update `.env` with your MongoDB connection string and JWT secret.

5. Start the server:
```bash
npm run dev
```

For production:
```bash
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login user
- `POST /api/auth/register` - Register new admin user

### Faculties
- `GET /api/faculties` - Get all faculties
- `POST /api/faculties` - Create faculty (requires auth)
- `PUT /api/faculties/:id` - Update faculty (requires auth)
- `DELETE /api/faculties/:id` - Delete faculty (requires auth)

### Subjects
- `GET /api/subjects` - Get all subjects
- `POST /api/subjects` - Create subject (requires auth)
- `PUT /api/subjects/:id` - Update subject (requires auth)
- `DELETE /api/subjects/:id` - Delete subject (requires auth)

### Branches
- `GET /api/branches` - Get all branches
- `POST /api/branches` - Create branch (requires auth)
- `PUT /api/branches/:id` - Update branch (requires auth)
- `DELETE /api/branches/:id` - Delete branch (requires auth)

### Timetable
- `GET /api/timetable` - Get all timetable entries
- `GET /api/timetable/search?branchId=...&facultyId=...&day=...` - Search timetable
- `POST /api/timetable` - Create timetable entry (requires auth)
- `PUT /api/timetable/:id` - Update timetable entry (requires auth)
- `DELETE /api/timetable/:id` - Delete timetable entry (requires auth)

## Authentication

Protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Database Setup

Before running the application, make sure MongoDB is installed and running. You can use:

- Local MongoDB: `mongodb://localhost:27017/timetable`
- MongoDB Atlas: Update the `MONGODB_URI` in `.env`

## Default Admin Account

The application uses a default admin account. Make sure to register a real admin user through the `/api/auth/register` endpoint in production.

