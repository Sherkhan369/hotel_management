# UI Folder — GEMINI Documentation

## Purpose
Contains all rendering functions and UI update handlers for the Hotel Management System.

## Responsibilities
- Render lists (rooms, customers, bookings)
- Display dashboard statistics
- Update forms, dropdowns, tables
- Show/hide modals and UI states

## File Guidelines
- `dashboard.js` → occupancy rate, revenue counters
- `ui-render.js` → reusable DOM rendering helpers
- All DOM manipulation code must live here
- No business logic (handled in modules/)

## Required Conventions
- Each function must update a specific UI area only
- Use CSS classes for animations and styling
- Keep DOM selectors at the top of file
- Ensure every rendering function is modular and clean

