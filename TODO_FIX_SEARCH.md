# TODO: Fix Search by Branch & Day and Faculty & Day

## Issue
Search by branch & day and search by faculty & day are not working properly.

## Analysis
- Frontend uses `searchByBranchAndDay` and `searchByFacultyAndDay` functions from TimetableContext
- These functions filter `timetableEntries` array locally
- The filtering logic compares `entry.branchId?._id || entry.branchId` with the provided `branchId`
- But the HomePage passes `branch.id` (which is likely a string ID) while the entries have `_id` (MongoDB ObjectId)

## Root Cause
The ID comparison is inconsistent:
- HomePage uses `branch.id` (from sampleData or API response)
- TimetableContext filtering uses `entry.branchId?._id || entry.branchId`
- The IDs don't match because one is string and one is ObjectId

## Solution
1. Update the search functions to handle both string IDs and ObjectId properly
2. Ensure consistent ID handling across the application
3. Test both search types

## Files Updated
- src/contexts/TimetableContext.jsx (search functions) - Updated to handle both _id and id fields, and convert to string for comparison
- src/components/HomePage.jsx - Updated dropdown values to use `_id || id` for proper ID passing
- src/components/SearchResults.jsx - Updated title generation to use `_id || id` for finding branches/faculties

## Testing
- Test search by branch & day
- Test search by faculty & day
- Verify results display correctly
