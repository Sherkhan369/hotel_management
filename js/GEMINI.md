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

