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

## // Correct
let roomPrice = 5500;    // Rs. 5500 stored as integer
let nights = 2;
let total = roomPrice * nights;

## // Wrong
let price = 5500.75;     // Avoid decimal floating errors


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