# How to Run the Time-Table Finder Project

## Quick Start

### Option 1: Start Everything Automatically

Open **TWO terminal windows** and run:

#### Terminal 1 - Backend Server
```powershell
cd backend
npm run dev
```

#### Terminal 2 - Frontend
```powershell
npm run dev
```

### Option 2: One-Time Setup

If this is your first time running the project:

1. **Create Environment Files:**

Create `backend/.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/timetable
JWT_SECRET=39f211787478429122bdaa792cbbd2866da9f50919dcff351b72501ba74085e44f0839e0e251281ad80b53cd9d2b6a5b849934772c28fd8f9b39f4c60745be1c
JWT_EXPIRE=7d
DEFAULT_ADMIN_USERNAME=admin
DEFAULT_ADMIN_PASSWORD=admin123
```

Create `.env` in root directory:
```env
VITE_API_URL=http://localhost:5000/api
```

2. **Initialize Database:**
```powershell
cd backend
npm run init-db
```

3. **Start Backend:**
```powershell
cd backend
npm run dev
```

4. **Start Frontend (in new terminal):**
```powershell
npm run dev
```

## Access the Application

Once both servers are running:

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000

## Default Login

- **Username**: admin
- **Password**: admin123

## Running in Background

To run both servers in the background (Windows PowerShell):

### Terminal 1:
```powershell
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; npm run dev"
```

### Terminal 2:
```powershell
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run dev"
```

## Troubleshooting

### MongoDB Not Running
If you see MongoDB connection errors:
```powershell
# Check if MongoDB service is running
Get-Service -Name MongoDB

# If not running, start it
Start-Service MongoDB
```

### Ports Already in Use
If ports 5000 or 5173 are in use:
- Change PORT in `backend/.env` to a different number
- Update VITE_API_URL in root `.env` to match

### Database Already Initialized
If `npm run init-db` says data exists:
- This is normal after first run
- The script will skip adding duplicate data

## Stop the Servers

To stop the servers:
```powershell
# Stop all node processes
Get-Process node | Stop-Process
```

Or press `Ctrl+C` in each terminal window.

## Verify Everything is Working

1. Backend health check: http://localhost:5000/api/health
2. Frontend: http://localhost:5173
3. Login to admin dashboard
4. Create a new faculty/subject/branch to test CRUD operations

## Next Steps

1. ✅ Backend server running on port 5000
2. ✅ Frontend running on port 5173
3. ✅ Database initialized with sample data
4. ✅ Access the application at http://localhost:5173
5. ✅ Login with admin/admin123 to access dashboard

Enjoy your Time-Table Finder! 🎉

