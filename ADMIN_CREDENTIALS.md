# Admin Login Credentials

## Default Admin Account

**Username**: `admin`

**Password**: `admin123`

---

## How to Login

1. Go to: http://localhost:5173/admin/login
2. Enter the credentials above
3. Click Login

---

## Important Notes

### First Time Login
- These credentials are created automatically when you run `npm run init-db` in the backend folder
- The password is hashed using bcrypt for security

### If Login Fails

**Problem**: Backend server not running
**Solution**: 
```powershell
cd backend
npm run dev
```

**Problem**: Backend running but can't connect
**Solution**: Check if MongoDB is running
```powershell
Get-Service MongoDB
Start-Service MongoDB
```

**Problem**: Database not initialized
**Solution**: Run initialization script
```powershell
cd backend
npm run init-db
```

### Security Reminder

**⚠️ WARNING**: These are default credentials for development only!

For production:
1. Change the password immediately
2. Create proper user management
3. Use strong passwords
4. Never commit credentials to version control

---

## Verify Backend is Running

Test the backend API:
```powershell
# Health check
curl http://localhost:5000/api/health

# Should return:
# {"status":"Server is running","timestamp":"..."}
```

---

## After Login

Once logged in, you can:
- Manage Faculties
- Manage Subjects
- Manage Branches  
- Manage Timetable Entries

All data will be saved to MongoDB database.

