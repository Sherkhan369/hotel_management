import { rooms as defaultRooms } from './data/rooms.js';
import { customers as defaultCustomers } from './data/customers.js';
import { renderRooms, renderCustomers } from './ui/ui-render.js';
import { saveData, loadData } from './data/local-storage.js';

console.log("App started");

let rooms = loadData('rooms') || defaultRooms;
let customers = loadData('customers') || defaultCustomers;

const navLinks = document.querySelectorAll('aside nav ul li a');
const content = document.getElementById('content');

function addRoom(e) {
    e.preventDefault();
    const category = document.getElementById('category').value;
    const price = parseInt(document.getElementById('price').value);
    const status = document.getElementById('status').value;
    const newRoom = {
        id: rooms.length + 1,
        category,
        price,
        status
    };
    rooms.push(newRoom);
    saveData('rooms', rooms);
    renderRooms(rooms);
}

function navigate(e) {
    e.preventDefault();
    const targetId = e.target.getAttribute('href').substring(1);
    
    switch (targetId) {
        case 'rooms':
            renderRooms(rooms);
            break;
        case 'dashboard':
            content.innerHTML = '<h2>Dashboard</h2>';
            break;
        case 'bookings':
            content.innerHTML = '<h2>Bookings</h2>';
            break;
        case 'customers':
            renderCustomers(customers);
            break;
        case 'staff':
            content.innerHTML = '<h2>Staff</h2>';
            break;
        case 'payments':
            content.innerHTML = '<h2>Payments</h2>';
            break;
        default:
            content.innerHTML = '<h2>Page not found</h2>';
    }
}

navLinks.forEach(link => link.addEventListener('click', navigate));

content.addEventListener('submit', (e) => {
    if (e.target.id === 'add-room-form') {
        addRoom(e);
    }
});

// Initially render the dashboard
content.innerHTML = '<h2>Dashboard</h2>';