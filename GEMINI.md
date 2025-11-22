# Hotel Management System (Web-Based)

## Project Overview

A professional web-based hotel management system for managing room bookings, customers, staff, services, payments, and hotel operations.
Built using HTML, CSS, and JavaScript, this project simulates real hotel workflow similar to modern hotel management dashboards.

## Core Features

- Room management (available, booked, under maintenance)  
- Customer registration & profile management  
- Online booking system (check-in / check-out)  
- Payment calculation (room price, nights, extra services)  
- Staff management (roles, schedules, contact)  
- Dashboard analytics (occupancy rate, earnings)  
- Search & filter for rooms & customers  
- Local storage data saving (no backend)


## Tech Stack

- Frontend Languages: HTML5, CSS3, JavaScript (ES6+)  
- UI Framework: Custom CSS (Bootstrap if needed)  
- Storage: Browser LocalStorage / JSON files  
- Architecture: Modular JavaScript (components & handlers)  

## Project Structure

hotel-management/
├── index.html                 # Main dashboard
├── css/
│   ├── styles.css             # Global styles
│   └── components.css         # Reusable UI components
├── js/
│   ├── app.js                 # App initialization
│   ├── data/
│   │   ├── rooms.js           # Rooms data & handlers
│   │   └── customers.js       # Customer data handling
│   ├── modules/
│   │   ├── booking.js         # Booking logic
│   │   ├── payments.js        # Payment calculator
│   │   └── staff.js           # Staff management
│   └── ui/
│       ├── dashboard.js       # Dashboard counters/charts
│       └── ui-render.js       # UI rendering helpers
└── assets/
    ├── images/
    └── icons/


## Important Data Handling Rule

Always store numeric values (room price, total bill, service charges) as integers to avoid float calculation errors.

## Room Categories

- Standard Room  
- Deluxe Room  
- Executive Room  
- Suite  
- Family Room  

## Booking Status  

- Available  
- Booked  
- Checked-in  
- Checked-out 
- Under Maintenance  

## System Modules  

- Rooms Module: Add/update/list room details  
- Booking Module: Reserve rooms, manage dates  
- Customer Module: Save customer profiles  
- Staff Module: Manage hotel staff  
- Payment Module: Bill generation + service charges  
- Dashboard Module: Show stats and occupancy

# CSS Folder — GEMINI Documentation

## Purpose
This folder contains all styling files for the Hotel Management System.  
The goal is to keep styles **modular, clean, and consistent** across all pages.

## Responsibilities
- Page layout and global styling
- UI components (cards, buttons, forms, tables)
- Responsive design for mobile, tablet, desktop
- Theme colors, shadows, grid structure

## File Guidelines
- `styles.css` → global resets, layout, typography
- `components.css` → cards, buttons, modals, tables, utility classes
- Avoid inline styles in HTML
- Use class-based styling (no element-level styling)
- Follow mobile-first approach

## Required Conventions
- Use `rem`/`em` instead of `px` for scaling
- Use CSS variables for colors
- Keep class names meaningful (BEM recommended)
- Maintain consistent spacing and shadows

# JavaScript Folder — GEMINI Documentation

## Purpose
This directory contains the core JavaScript files responsible for:
- App initialization
- Event listeners
- Routing between UI sections
- High-level global functions

## Responsibilities
- Manage state between modules
- Connect UI with logic layers
- Initialize dashboard values
- Load data from LocalStorage

## File Guidelines
- `app.js` is the entry point for all JS logic
- Do not put business logic here (use modules/)
- Only trigger rendering functions here

## Required Conventions
- Use ES6 modules
- Keep functions small and single-purpose
- Use camelCase for variables & functions
- Avoid direct DOM manipulation inside business logic — use `ui/` folder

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

# Assets Folder — GEMINI Documentation

## Purpose
This folder contains all static assets for the Hotel Management System.

## Responsibilities
- Store images (logos, room photos)
- Store icons (UI elements, favicons)

## File Guidelines
- `images/` → high-quality images in `.jpg` or `.png` format
- `icons/` → SVG icons for scalability

## Required Conventions
- Keep file names descriptive (e.g., `room-deluxe.jpg`)
- Optimize images for web to reduce load times
- Use a consistent icon set

# Images Folder — GEMINI Documentation

## Purpose
This folder contains all images used in the Hotel Management System.

## Responsibilities
- Store photos of hotel rooms
- Store logos or other branding assets

## File Guidelines
- Use descriptive file names (e.g., `standard-room-1.jpg`)
- Optimize all images for the web
- Prefer `.jpg` for photos and `.png` for graphics with transparency

# Icons Folder — GEMINI Documentation

## Purpose
This folder contains all SVG icons used in the Hotel Management System.

## Responsibilities
- Store icons for UI elements (e.g., buttons, navigation)
- Provide a consistent set of icons for the application

## File Guidelines
- Use SVG format for all icons
- Keep file names descriptive (e.g., `icon-booking.svg`)
- Ensure icons are optimized and have a consistent style
