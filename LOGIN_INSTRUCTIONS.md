# 🔐 Admin Login Instructions

## Your Credentials

### Username:
```
admin
```

### Password:
```
admin123
```

---

## How to Login

1. **Open your browser**
2. **Go to**: http://localhost:5173/admin/login
3. **Enter username**: `admin`
4. **Enter password**: `admin123`
5. **Click Login**

---

## What to Expect

✅ **Success**: You'll be redirected to the admin dashboard where you can:
- Manage Faculties
- Manage Subjects
- Manage Branches
- Manage Timetable Entries

❌ **If Login Fails**: See troubleshooting below

---

## Troubleshooting

### Error: "Invalid credentials"

**Solution 1**: Make sure backend is running
```powershell
# Check if backend is running on port 5000
curl http://localhost:5000/api/health

# If not running, start it:
cd backend
npm run dev
```

**Solution 2**: Database might not be initialized
```powershell
cd backend
npm run init-db
```

**Solution 3**: Check browser console for errors
- Open Developer Tools (F12)
- Go to Console tab
- Look for any error messages

### Error: "Connection refused" or "Network error"

**Problem**: Backend server is not running

**Solution**: Start the backend
```powershell
cd backend
npm run dev
```

Wait for the message: "Server is running on port 5000"

### Error: "Cannot reach backend"

**Problem**: Backend and frontend connection issue

**Solution**: Check environment variables
- Frontend `.env` should have: `VITE_API_URL=http://localhost:5000/api`
- Make sure backend server is running

### Error: "Database connection failed"

**Problem**: MongoDB is not running

**Solution**: Start MongoDB service
```powershell
# Check if MongoDB is running
Get-Service MongoDB

# If not running:
Start-Service MongoDB

# If service doesn't exist, install MongoDB first
```

---

## Current Status Check

### ✅ Frontend
- URL: http://localhost:5173
- Status: Should be running
- Check: Open in browser

### ✅ Backend  
- URL: http://localhost:5000
- Status: Now running
- Check: http://localhost:5000/api/health

### ✅ Database
- MongoDB: Connected
- Admin User: Created
- Sample Data: Loaded

---

## Quick Test

To verify everything is working:

1. **Check backend**:
   ```powershell
   curl http://localhost:5000/api/health
   ```
   Should return: `{"status":"Server is running"...}`

2. **Check frontend**:
   Open: http://localhost:5173
   Should show the homepage

3. **Check login page**:
   Open: http://localhost:5173/admin/login
   Should show the login form

4. **Try login**:
   - Username: `admin`
   - Password: `admin123`
   - Should redirect to dashboard

---

## Security Notes

⚠️ **For Production**: 
- Change the default password
- Use strong passwords
- Enable HTTPS
- Add rate limiting
- Never use these credentials in production

---

## Need Help?

Check these files:
- `SETUP.md` - Complete setup guide
- `ADMIN_CREDENTIALS.md` - Credentials reference
- `PROJECT_SUMMARY.md` - What was added

**Still having issues?**
1. Make sure MongoDB is running
2. Make sure backend is running (port 5000)
3. Make sure frontend is running (port 5173)
4. Check browser console for errors
5. Verify credentials are correct

---

## Success! 🎉

Once logged in, you'll have full access to manage:
- ✅ Faculties
- ✅ Subjects  
- ✅ Branches
- ✅ Timetable Entries

All operations will be saved to MongoDB database.

