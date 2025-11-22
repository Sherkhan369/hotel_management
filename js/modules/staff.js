import { saveDB } from '../data/local-storage.js';

export function addStaff(db, staffMember) {
    const newStaff = {
        id: db.staff.length > 0 ? Math.max(...db.staff.map(s => s.id)) + 1 : 1,
        ...staffMember
    };
    db.staff.push(newStaff);
    saveDB(db);
    return newStaff;
}

export function getStaffById(db, id) {
    return db.staff.find(s => s.id === id);
}