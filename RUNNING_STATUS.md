# Project Running Status

## Current Status

### ✅ Frontend Server
- **Status**: Running
- **URL**: http://localhost:5173
- **Port**: 5173
- **Started**: Successfully

### ⚠️ Backend Server  
- **Status**: Starting/Checking...
- **URL**: http://localhost:5000
- **Port**: 5000

### ✅ Database
- **Status**: Initialized
- **MongoDB**: Connected
- **Sample Data**: Loaded
- **Admin User**: Created (admin/admin123)

## How to Access

### 1. Open Your Browser
Go to: **http://localhost:5173**

### 2. Using the Application

#### Public Features (No Login Required):
- Search timetable by branch and day
- Search timetable by faculty and day
- View timetable results

#### Admin Features (Login Required):
- Login at: http://localhost:5173/admin/login
- Username: `admin`
- Password: `admin123`

From admin dashboard you can:
- Manage Faculties
- Manage Subjects  
- Manage Branches
- Manage Timetable Entries

## Quick Commands

### Start Backend (if not running):
```powershell
cd backend
npm run dev
```

### Start Frontend (if not running):
```powershell
npm run dev
```

### Check if Servers are Running:
```powershell
# Check Node processes
Get-Process node

# Check ports
netstat -an | Select-String "5000|5173"
```

### Stop All Servers:
```powershell
Get-Process node | Stop-Process
```

## Troubleshooting

### Frontend Shows but Backend Not Connected

1. **Check if backend is running:**
   ```powershell
   cd backend
   npm run dev
   ```

2. **Verify MongoDB is running:**
   ```powershell
   Get-Service MongoDB
   ```

3. **Check backend health:**
   Open browser: http://localhost:5000/api/health

### Can't Login

**Error**: Invalid credentials
- Use: `admin` / `admin123`
- Make sure backend is running
- Check browser console for errors

**Error**: Authentication failed
- Verify JWT_SECRET is set in backend/.env
- Restart backend server

### Database Connection Error

```powershell
# Start MongoDB
Start-Service MongoDB

# Or if using MongoDB Atlas, update MONGODB_URI in backend/.env
```

## Next Steps

1. ✅ Open http://localhost:5173 in your browser
2. ✅ Try searching for timetables
3. ✅ Login as admin to manage data
4. ✅ Create, edit, delete entries
5. ✅ Enjoy the application!

## Project Information

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Node.js + Express + MongoDB
- **Authentication**: JWT-based
- **Database**: MongoDB with Mongoose

For detailed setup instructions, see `SETUP.md`

