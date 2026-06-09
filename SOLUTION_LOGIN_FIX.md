# ✅ SOLUTION: Fix "Invalid Credentials" Error

## The Issue
You're getting "Invalid credentials" even with the correct username and password.

## Root Cause
The admin user password in the database was incorrectly hashed. I've already fixed this in the database.

## ✅ SOLUTION - Restart Backend

The backend server needs to be restarted to pick up the database changes.

### Step-by-Step Fix:

### Option 1: Quick Restart (Recommended)

1. **Find the backend terminal window**
   - Look for terminal showing "Server is running on port 5000"

2. **In that terminal, press `Ctrl+C`**
   - This stops the backend server

3. **Then run again:**
   ```powershell
   npm run dev
   ```

### Option 2: New Terminal Window

If you can't find the backend terminal:

1. **Open a NEW PowerShell terminal**
2. **Navigate to backend folder:**
   ```powershell
   cd C:\Users\mudav\Downloads\Time-Table-Finder-master\Time-Table-Finder\backend
   ```
3. **Start the backend:**
   ```powershell
   npm run dev
   ```

---

## After Restarting Backend

### Test Login:

1. **Open browser**: http://localhost:5173/admin/login
2. **Username**: `admin`
3. **Password**: `admin123`
4. **Click Login**

✅ **Should work now!**

---

## Verify Everything is Running

### Check Backend:
```powershell
curl http://localhost:5000/api/health
```
Should return: `{"status":"Server is running"...}`

### Check Frontend:
Open: http://localhost:5173

### Check Login Page:
Open: http://localhost:5173/admin/login

---

## If Still Not Working

### Last Resort - Register New Admin:

Run this in PowerShell:
```powershell
$body = '{"username":"newadmin","password":"admin123"}'
Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" -Method Post -Body $body -ContentType "application/json"
```

Then login with:
- Username: `newadmin`
- Password: `admin123`

---

## Current Process Status

From your terminal output, I can see:
- ✅ Backend running on port 5000 (Process ID: 10556)
- ✅ Frontend running on port 5173 (Process ID: 26088)
- ✅ Database fixed (admin user recreated)
- ⚠️ Backend needs restart to load new user data

---

## Summary

1. ✅ Database is fixed
2. ✅ Admin user password is correct: `admin123`
3. ⏳ You need to restart backend
4. ✅ Frontend is ready to use

**Action Required:**
Go to your backend terminal and press `Ctrl+C`, then run `npm run dev` again.

Then try login at: http://localhost:5173/admin/login

**Credentials:**
- Username: `admin`
- Password: `admin123`

---

## Need Help?

The key issue was that the admin password in the database was hashed twice (by the schema's pre-save hook and by the init script). I've fixed this by:
1. Clearing the old admin user
2. Creating a new admin with the correct hashed password
3. Verifying the password works

Now you just need to restart the backend server to pick up the changes!

