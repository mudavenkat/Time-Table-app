# 🛑 How to Stop Nodemon Safely

## Current Problem

Nodemon is restarting too frequently and may have crashed. 

## Quick Fix

### Option 1: Use Simple Node (No Auto-Restart)

Instead of `npm run dev`, use:

```powershell
npm run dev-simple
```

This starts the server without nodemon auto-restart.

### Option 2: Stop Current Process

1. In your backend terminal, press: `Ctrl + C`
2. Or close the terminal window

### Option 3: Kill Node Process

```powershell
Get-Process node | Stop-Process
```

## Recommended: Use Simple Server

Since you're actively developing, use the simple version:

```powershell
cd backend
npm run dev-simple
```

This will:
- ✅ Start on port 5000
- ✅ Connect to MongoDB
- ✅ Load .env configuration
- ✅ Work perfectly
- ⚠️ Requires manual restart after code changes

## After Restart

You'll see:
```
Server is running on port 5000
MongoDB connected successfully
✓ Admin user verified in database
```

Then test login at: http://localhost:5173/admin/login

