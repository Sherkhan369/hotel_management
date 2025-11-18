# Data Folder — GEMINI Documentation

## Purpose
Handles all data structures used across the project.  
This includes rooms, customers, bookings, and staff.

## Responsibilities
- Store default mock data (JSON-like arrays)
- Provide CRUD functions (add, update, delete)
- Handle LocalStorage load/save operations
- Ensure all numeric values (prices, totals) are stored as integers

## File Guidelines
- `rooms.js` → rooms dataset + room CRUD
- `customers.js` → customer data & helpers
- Each file must export pure data functions only
- Do NOT include DOM logic here

## Required Conventions
- Always store money as integers
- Export functions as named exports
- Keep each dataset in a separate file

