# 📚 Book Management System

**Student Name:** Charley Clyde Flores  
**Section:** [Your Section]  

## System Description
This is a frontend prototype for the Library Management System proposed in Module 6.  
**Selected Entity:** Books

## Features
- ✅ Add new books
- ✅ View all books in a table
- ✅ Edit existing books
- ✅ Delete books with confirmation
- ✅ Search by title, author, or ID
- ✅ Form validation (required fields)
- ✅ Data persists after refresh (localStorage)
- ✅ Responsive design (works on mobile & desktop)

## Technologies Used
- Vue.js 3 + Vite
- Tailwind CSS v4
- JavaScript
- localStorage
- Git + GitHub
- GitHub Actions (CI)

## How to Run
```bash
npm install
npm run dev

## Module 9 - Software Evolution

### Change Request: CR-M9-01
- **Type:** Perfective Maintenance
- **Change:** Added Status Filter to record list
- **Version:** 1.1.0

### What Changed
- Added a "Filter by Status" dropdown above the record table
- Table now shows "Showing X of Y" count
- Empty state updated for filtered results

### What Remained Stable
- All CRUD operations
- Search, validation, delete confirmation
- localStorage persistence
- Responsive design
- All Module 8 tests still pass

### Test Results
- 12 manual test cases: All Passed
- Vitest automated tests: 11/11 Passed
- Build: Successful
- CI: Green checkmark
    
### Release Notes
See PDF report for full release notes.