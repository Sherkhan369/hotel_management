# Modules Folder — GEMINI Documentation

## Purpose
This folder contains core business logic modules for the Hotel Management System.

## Responsibilities
Each module handles a separate hotel operation:
- `booking.js` → booking creation, check-in, check-out
- `payments.js` → bill calculation, room charges, extra services
- `staff.js` → staff records, roles, scheduling

## File Guidelines
- Keep all logic independent of the UI
- Do not include DOM code
- Export only functions (pure logic)
- Should work with data from `/data` folder

## Required Conventions
- All functions must be reusable with any UI
- File name must reflect feature (e.g., `pricing.js`, `notifications.js`)
- Use integer arithmetic for calculations
- Return structured objects (no HTML strings)

