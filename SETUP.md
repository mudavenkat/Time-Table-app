# Setup Guide for Time-Table Finder

Complete guide to set up and run the full-stack Time-Table Finder application.

## Prerequisites

Before you begin, ensure you have installed:

1. **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
2. **MongoDB** - Either:
   - Local installation: [Download MongoDB](https://www.mongodb.com/try/download/community)
   - Or MongoDB Atlas (cloud): [Sign up free](https://www.mongodb.com/cloud/atlas)

## Step 1: Install MongoDB

### Option A: Local MongoDB
1. Download and install MongoDB Community Edition
2. Start MongoDB service:
   - Windows: MongoDB should start automatically
   - Mac/Linux: `sudo service mongod start`

### Option B: MongoDB Atlas (Recommended)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (free tier)
4. Get your connection string

## Step 2: Clone and Install

### Frontend Dependencies
```bash
# In the root directory
npm install
```

### Backend Dependencies
```bash
# Navigate to backend folder
cd backend
npm install
cd ..
```

## Step 3: Configure Environment Variables

### Frontend Configuration
Create a `.env` file in the root directory:
```
VITE_API_URL=http://localhost:5000/api
```

### Backend Configuration
Create a `backend/.env` file (or copy from `backend/env.example`):
```
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration (for local MongoDB)
MONGODB_URI=mongodb://localhost:27017/timetable

# OR for MongoDB Atlas (replace with your connection string)
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/timetable

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d

# Default Admin Credentials
DEFAULT_ADMIN_USERNAME=admin
DEFAULT_ADMIN_PASSWORD=admin123
```

## Step 4: Generate JWT Secret Key

### Generate a Secure Secret Key

```bash
cd backend
npm run generate-secret
```

This will generate 3 secure random JWT secret keys. **Copy one of them**.

### Update Your .env File

Open `backend/.env` and replace the JWT_SECRET value with the one you copied:

```env
JWT_SECRET=<paste-your-generated-secret-here>
```

### Alternative: Generate Manually

If the script doesn't work, you can generate a secret manually:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

## Step 5: Initialize Database

Navigate to the backend folder and run the initialization script:

```bash
cd backend
npm run init-db
```

This will:
- Create the default admin user (username: `admin`, password: `admin123`)
- Add sample data for faculties, branches, and subjects

**Note:** On first run, make sure MongoDB is running.

## Step 6: Start the Application

### Terminal 1 - Backend Server
```bash
cd backend
npm run dev
```

The backend will start on `http://localhost:5000`

### Terminal 2 - Frontend
```bash
# In the root directory
npm run dev
```

The frontend will start on `http://localhost:5173`

## Step 7: Access the Application

1. Open your browser and go to `http://localhost:5173`
2. Use the homepage to search for timetables
3. Login as admin:
   - Go to `/admin/login`
   - Username: `admin`
   - Password: `admin123`
4. Access the admin dashboard to manage data

## Troubleshooting

### MongoDB Connection Issues

**Error: "MongoDB connected successfully" not showing**
- Make sure MongoDB is running
- Check your `MONGODB_URI` in `backend/.env`
- For local MongoDB: Ensure MongoDB service is started
- For Atlas: Check your connection string and network access

### Port Already in Use

**Error: "Port 5000 is already in use"**
- Change `PORT=5001` in `backend/.env`
- Update `VITE_API_URL=http://localhost:5001/api` in root `.env`

### CORS Errors

If you see CORS errors:
- Make sure backend is running
- Check `VITE_API_URL` in frontend `.env`
- Backend should have CORS enabled (already configured)

### Database Empty After Init

If the database appears empty:
1. Run `npm run init-db` in the backend folder again
2. Check MongoDB connection in backend logs
3. Verify you're looking at the correct database in MongoDB Compass

## Default Login Credentials

- **Username:** `admin`
- **Password:** `admin123`

**Important:** Change these credentials after first login for production use.

## Project Structure

```
Time-Table-Finder/
├── backend/              # Backend API server
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── middleware/      # Auth middleware
│   ├── init-db.js      # Database initialization
│   └── server.js        # Express server
├── src/                 # Frontend source code
│   ├── components/     # React components
│   ├── contexts/       # React contexts
│   ├── services/      # API service
│   └── ...
├── .env                # Frontend environment
├── package.json        # Frontend dependencies
└── README.md

backend/
├── .env                # Backend environment
├── package.json        # Backend dependencies
└── ...
```

## API Endpoints

The backend provides RESTful API endpoints:

- `GET /api/health` - Health check
- `POST /api/auth/login` - User login
- `GET /api/faculties` - Get all faculties
- `POST /api/faculties` - Create faculty (auth required)
- `PUT /api/faculties/:id` - Update faculty (auth required)
- `DELETE /api/faculties/:id` - Delete faculty (auth required)
- Similar endpoints for subjects, branches, and timetable entries

See `backend/README.md` for complete API documentation.

## Next Steps

1. **Security:** Change default JWT secret and admin password
2. **Production:** Set up proper database backups
3. **Deployment:** Deploy backend to services like Heroku, Railway, or Render
4. **Frontend:** Deploy frontend to Vercel, Netlify, or similar
5. **Features:** Add more features like email notifications, export to PDF, etc.

## Need Help?

- Check MongoDB logs if database issues occur
- Check browser console for frontend errors
- Check backend terminal for API errors
- Review the environment variables configuration

Happy coding! 🚀

