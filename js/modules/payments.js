
import { getRoomById } from '../data/rooms.js';

export function calculateBill(db, booking) {
    const room = getRoomById(db, booking.roomId);
    if (!room) {
        return 0;
    }

    const checkIn = new Date(booking.checkIn);
    const checkOut = new Date(booking.checkOut);
    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
    
    return room.price * nights;
}
