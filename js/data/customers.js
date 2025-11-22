
import { saveDB } from './local-storage.js';

export function addCustomer(db, customer) {
    const newCustomer = {
        id: db.customers.length > 0 ? Math.max(...db.customers.map(c => c.id)) + 1 : 1,
        ...customer
    };
    db.customers.push(newCustomer);
    saveDB(db);
    return newCustomer;
}

export function getCustomerById(db, id) {
    return db.customers.find(c => c.id === id);
}
