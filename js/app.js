
import { loadDB, saveDB } from './data/local-storage.js';
import { renderDashboard } from './ui/dashboard.js';

document.addEventListener('DOMContentLoaded', () => {
    console.log('App initialized.');
    const db = loadDB();
    if (db) {
        renderDashboard(db);
    }
});
