# 📊 MongoDB Compass - View Your Data

## ✅ Your Database Status

From the check, I can see your MongoDB database **IS working** and has data:

```
✓ Collections in "timetable" database:
✓ timetableentries: 0 documents
✓ faculties: 1 documents
✓ branches: 0 documents
✓ users: 1 documents
✓ subjects: 0 documents

📍 Connection String: mongodb://localhost:27017
```

## How to View in MongoDB Compass

### 1. Open MongoDB Compass
- Open your MongoDB Compass application

### 2. Connect to Database
Enter this connection string:
```
mongodb://localhost:27017
```

OR click **Connect** and select **Localhost** if available.

### 3. Select Database
- In the left sidebar, you should see **databases**
- Click on **`timetable`** database
- You should see collections: `users`, `faculties`, `branches`, `subjects`, `timetableentries`

### 4. View Collections
Click on any collection to see its documents:
- **users** - Contains admin user (1 document)
- **faculties** - Contains sample faculty data (1+ documents)
- **branches** - Contains branch data
- **subjects** - Contains subject data
- **timetableentries** - Contains timetable entries

## Why Data Might Not Show in Compass

### Common Issue 1: Wrong Database
You might be looking at the wrong database:
- ✅ Look in: **`timetable`** database
- ❌ NOT: `admin`, `local`, or `test`

### Common Issue 2: Data Not Saved Yet
If you haven't added data through the website yet:
1. Login to your website: http://localhost:5173/admin/login
2. Add a faculty, subject, or timetable entry
3. Refresh Compass to see the data

### Common Issue 3: Compass Not Connected
1. Make sure MongoDB is running:
   ```powershell
   Get-Service MongoDB
   ```
2. If not running, start it:
   ```powershell
   Start-Service MongoDB
   ```

### Common Issue 4: Need to Refresh
- In MongoDB Compass, click the **Refresh** button
- Or disconnect and reconnect

## How to Verify Data is Being Saved

### Test 1: Check Current Data
Run this command to see current data:
```powershell
cd backend
node check-collections.js
```

### Test 2: Add Data Through Website
1. Go to: http://localhost:5173/admin/login
2. Login with: `admin` / `admin123`
3. Add a faculty:
   - Click on "Faculties" tab
   - Click "Add Faculty"
   - Fill the form and submit
4. Check in Compass - data should appear!

### Test 3: View Specific Collection
In Compass, you can:
1. Click on **faculties** collection
2. You should see all faculty documents
3. Click on a document to see its data

## Step-by-Step: View Your Data in Compass

1. **Open MongoDB Compass**

2. **Connect** using: `mongodb://localhost:27017`
   OR click **Connect** → **Localhost**

3. **Left Sidebar**: Look for:
   ```
   DATABASES (5)
   ├── admin
   ├── config  
   ├── local
   ├── test
   └── timetable  ← THIS ONE!
   ```

4. **Expand `timetable`** database

5. **Click on `faculties`** collection
   - You should see your faculty data

6. **Click on `users`** collection
   - You should see the admin user

## Connection Details

Your backend is using:
- **Database Name**: `timetable`
- **Connection**: `mongodb://localhost:27017/timetable`
- **Collections**: users, faculties, branches, subjects, timetableentries

## Quick Test Script

To view all data in your database, run:

```powershell
cd backend
node -e "const mongoose=require('mongoose'); mongoose.connect('mongodb://localhost:27017/timetable').then(async ()=>{const db=mongoose.connection.db;const cols=await db.listCollections().toArray();for(const col of cols){const docs=await db.collection(col.name).find().toArray();console.log(`\n${col.name}:`,docs);}process.exit(0);});"
```

## Troubleshooting

### "Database timetable doesn't exist"
- This is normal if you haven't added data yet
- Add data through the website first

### "Empty collections"
- Normal if you haven't added data yet
- Add data through admin dashboard

### "Can't connect to MongoDB"
1. Check if MongoDB is running: `Get-Service MongoDB`
2. Start it: `Start-Service MongoDB`
3. Try connecting again in Compass

## Summary

✅ Your MongoDB is working correctly  
✅ Database name: `timetable`  
✅ Collections exist: users, faculties, branches, subjects, timetableentries  
✅ Connection: `mongodb://localhost:27017`  

**To see data:**
1. In Compass, connect to `mongodb://localhost:27017`
2. Select `timetable` database
3. Click on any collection to view documents
4. Or add data through your website first!

---

**Current Data Status:**
- users: 1 document (admin user)
- faculties: 1 document (from init-db)
- Other collections: 0 documents (add data through website)

