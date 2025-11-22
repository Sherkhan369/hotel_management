
const DB_NAME = 'hotelManagementDB';

const initialDB = {
    rooms: [
        { id: 1, category: 'Standard Room', price: 5500, status: 'Available' },
        { id: 2, category: 'Deluxe Room', price: 7500, status: 'Booked' },
        { id: 3, category: 'Executive Room', price: 9500, status: 'Checked-in' },
        { id: 4, category: 'Suite', price: 12500, status: 'Available' },
        { id: 5, category: 'Family Room', price: 11000, status: 'Under Maintenance' },
    ],
    customers: [
        { id: 1, name: 'John Doe', email: 'john.doe@example.com' },
        { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com' },
    ],
    bookings: [
        { id: 1, customerId: 1, roomId: 2, checkIn: '2025-11-20', checkOut: '2025-11-22', status: 'Booked' },
        { id: 2, customerId: 2, roomId: 3, checkIn: '2025-11-18', checkOut: '2025-11-21', status: 'Checked-in' },
    ],
    staff: [
        { id: 1, name: 'Manager Mike', role: 'Manager' },
        { id: 2, name: 'Receptionist Rita', role: 'Receptionist' },
    ]
};

export function loadDB() {
    const db = localStorage.getItem(DB_NAME);
    if (db) {
        return JSON.parse(db);
    } else {
        saveDB(initialDB);
        return initialDB;
    }
}

export function saveDB(db) {
    localStorage.setItem(DB_NAME, JSON.stringify(db));
}
