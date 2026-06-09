# 🚀 Quick Fix - Restart Backend Server

## The Problem Fixed
✅ Database has been fixed - the admin user password was incorrectly hashed, now it's correct.

## What You Need To Do

### Step 1: Stop Current Backend
In your backend terminal (where you see "Server is running on port 5000"), press:
```
Ctrl + C
```

### Step 2: Restart Backend
In the same terminal, run:
```
npm run dev
```

### Step 3: Try Login Again
1. Go to: http://localhost:5173/admin/login
2. Username: `admin`
3. Password: `admin123`
4. Click Login

✅ Should work now!

---

## What Was Fixed?

The admin user password was being hashed incorrectly. I've now:
- ✅ Cleared the bad admin user from database
- ✅ Created a new admin user with correctly hashed password
- ✅ Verified the password works: `admin123`

The backend just needs to restart to load this new user data.

---

## Quick Restart Commands

If you can't find the backend terminal, open a NEW terminal:

```powershell
# Navigate to project
cd C:\Users\mudav\Downloads\Time-Table-Finder-master\Time-Table-Finder

# Navigate to backend
cd backend

# Start backend (this will also kill any old process on port 5000)
npm run dev
```

---

## Verify It's Working

After restarting backend, test login:

```powershell
curl http://localhost:5000/api/health
```

If you see `{"status":"Server is running"...}`, backend is running!

Then try login in browser: http://localhost:5173/admin/login

