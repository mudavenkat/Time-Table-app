# 🚀 Start Backend - Fixed Version

## Nodemon Issue Fixed

Nodemon was restarting too frequently and causing crashes. I've fixed this.

## How to Start Backend Now

### Option 1: Use Nodemon (Auto-Restart Fixed)
```powershell
cd backend
npm run dev
```

### Option 2: Use Simple Node (No Auto-Restart) **RECOMMENDED**
```powershell
cd backend
npm run dev-simple
```

This is better for now - no crashing!

### Option 3: Regular Node
```powershell
cd backend
npm start
```

## What Changed

✅ Created `nodemon.json` configuration  
✅ Added 2 second delay between restarts  
✅ Added `dev-simple` command (no nodemon)  
✅ Server will use correct `timetable` database  

## After Starting

You should see:
```
Server is running on port 5000
MongoDB connected successfully
✓ Admin user verified in database
  Username: admin
  Ready for login
```

## Test It

1. **Start backend:** `npm run dev-simple` (in backend folder)
2. **Open browser:** http://localhost:5173/admin/login
3. **Login:** `admin` / `admin123`
4. **Add data:** Add a faculty or timetable entry
5. **Check Compass:** Should save to `timetable` database!

## Current Database Config

```
MONGODB_URI=mongodb://localhost:27017/timetable
```

Data will now save to **`timetable`** database ✅

