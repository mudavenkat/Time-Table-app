# TODO: Fix Faculty, Branch, Subject Update and Delete

## Issue
Faculty, branch, and subject management components can create new items but cannot update or delete existing ones.

## Root Cause
The components are using `faculty.id`, `branch.id`, `subject.id` for operations, but the database objects have `_id` field (MongoDB ObjectId). The `id` field is undefined, so update/delete operations fail because they pass undefined as the ID.

## Solution
Update the management components to use `item._id || item.id` for consistency, since the context and API expect the MongoDB _id.

## Files Updated
- src/components/admin/FacultyManagement.jsx - Updated key, handleDelete, handleEdit to use `_id || id`
- src/components/admin/BranchManagement.jsx - Updated key, handleDelete, handleEdit to use `_id || id`
- src/components/admin/SubjectManagement.jsx - Updated key, handleDelete, handleEdit to use `_id || id`

## Changes Made
- Changed all `item.id` references to `item._id || item.id`
- Updated handleEdit to set `id: item._id || item.id` on editing objects
- Updated key props for React lists to use `_id || id`

## Testing
- Test creating, updating, and deleting faculties, branches, and subjects
- Verify that operations work correctly with database IDs
- Check that edit forms populate correctly
- Confirm delete operations remove items properly
