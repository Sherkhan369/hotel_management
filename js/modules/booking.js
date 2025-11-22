
import { saveDB } from '../data/local-storage.js';
import { updateRoomStatus } from '../data/rooms.js';

export function createBooking(db, booking) {
    const newBooking = {
        id: db.bookings.length > 0 ? Math.max(...db.bookings.map(b => b.id)) + 1 : 1,
        status: 'Booked',
        ...booking
    };
    db.bookings.push(newBooking);
    updateRoomStatus(db, booking.roomId, 'Booked');
    saveDB(db);
    return newBooking;
}

export function checkIn(db, bookingId) {
    const booking = db.bookings.find(b => b.id === bookingId);
    if (booking) {
        booking.status = 'Checked-in';
        updateRoomStatus(db, booking.roomId, 'Checked-in');
        saveDB(db);
    }
}

export function checkOut(db, bookingId) {
    const booking = db.bookings.find(b => b.id === bookingId);
    if (booking) {
        booking.status = 'Checked-out';
        updateRoomStatus(db, booking.roomId, 'Available');
        saveDB(db);
    }
}
