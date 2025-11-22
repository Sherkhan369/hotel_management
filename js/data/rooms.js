
import { saveDB } from './local-storage.js';

export function updateRoomStatus(db, roomId, status) {
    const room = db.rooms.find(r => r.id === roomId);
    if (room) {
        room.status = status;
        saveDB(db);
    }
}

export function getRoomById(db, id) {
    return db.rooms.find(r => r.id === id);
}
