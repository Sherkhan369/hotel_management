
function getOccupancyRate(rooms) {
    const totalRooms = rooms.length;
    if (totalRooms === 0) return '0%';
    const occupiedRooms = rooms.filter(room => room.status === 'Booked' || room.status === 'Checked-in').length;
    return `${Math.round((occupiedRooms / totalRooms) * 100)}%`;
}

function getAvailableRooms(rooms) {
    return rooms.filter(room => room.status === 'Available').length;
}

function getTotalEarnings(bookings, rooms) {
    return bookings.reduce((total, booking) => {
        const room = rooms.find(r => r.id === booking.roomId);
        if (room) {
            const checkIn = new Date(booking.checkIn);
            const checkOut = new Date(booking.checkOut);
            const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
            return total + (room.price * nights);
        }
        return total;
    }, 0);
}

function getPendingCheckIns(bookings) {
    const today = new Date().toISOString().slice(0, 10);
    return bookings.filter(booking => booking.checkIn === today && booking.status === 'Booked').length;
}

export function renderDashboard(db) {
    const occupancyRateEl = document.querySelector('.card:nth-child(1) .stat');
    const availableRoomsEl = document.querySelector('.card:nth-child(2) .stat');
    const totalEarningsEl = document.querySelector('.card:nth-child(3) .stat');
    const pendingCheckInsEl = document.querySelector('.card:nth-child(4) .stat');

    if (occupancyRateEl) {
        occupancyRateEl.textContent = getOccupancyRate(db.rooms);
    }
    if (availableRoomsEl) {
        availableRoomsEl.textContent = getAvailableRooms(db.rooms);
    }
    if (totalEarningsEl) {
        totalEarningsEl.textContent = `$${(getTotalEarnings(db.bookings, db.rooms) / 100).toLocaleString()}`;
    }
    if (pendingCheckInsEl) {
        pendingCheckInsEl.textContent = getPendingCheckIns(db.bookings);
    }
}
