# 📊 How to View Data in MongoDB Compass

## Quick Steps

1. **Open MongoDB Compass**

2. **Connect** using: `mongodb://localhost:27017`

3. **Important**: Select **`timetable`** database (NOT admin, local, or test)

4. **Click on collections** to view data

## Your Collections

Current status:
```
timetable (database)
├── users - 1 document (admin user)
├── faculties - 1 document  
├── branches - 0 documents (add through website)
├── subjects - 0 documents (add through website)
└── timetableentries - 0 documents (add through website)
```

## Why Data Might Not Show?

### If Collections Appear Empty:
This is **NORMAL** - you need to add data through the website first!

### To Add Data:
1. Login to: http://localhost:5173/admin/login
2. Credentials: `admin` / `admin123`
3. Click on "Faculties" tab
4. Click "Add Faculty" button
5. Fill the form and submit
6. **Go back to Compass and refresh** - you'll see the new faculty!

## View Existing Data

You should ALREADY see:
- **users** collection: Contains admin user with hashed password
- **faculties** collection: Contains 1 sample faculty from initialization

## Verify Connection

Run this to see current data:
```powershell
cd backend
node check-collections.js
```

## Connection String

```
mongodb://localhost:27017
Database: timetable
Collections: users, faculties, branches, subjects, timetableentries
```

## Need More Data?

The website has sample data loaded. To see it in Compass:
1. Make sure you're viewing the **`timetable`** database
2. Click on **`faculties`** collection
3. You should see faculty data there

The reason you only see 1 faculty is that the sample data script only added that one during initialization.

**To add more**: Use the admin dashboard to add faculties, subjects, branches, and timetable entries!

