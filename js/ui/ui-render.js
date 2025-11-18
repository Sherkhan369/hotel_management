


function renderList(items, title, cardRenderer) {

    const content = document.getElementById('content');

    const itemsHtml = items.map(cardRenderer).join('');

    content.innerHTML = `<h2>${title}</h2><div class="item-list">${itemsHtml}</div>`;

}



function renderRoomCard(room) {

    return `

        <div class="room-card">

            <h3>${room.category}</h3>

            <p>Price: ${room.price}</p>

            <p>Status: ${room.status}</p>

        </div>

    `;

}



function renderRooms(rooms) {

    renderList(rooms, 'Rooms', renderRoomCard);

}



function renderCustomerCard(customer) {

    return `

        <div class="customer-card">

            <h3>${customer.name}</h3>

            <p>Email: ${customer.email}</p>

            <p>Phone: ${customer.phone}</p>

        </div>

    `;

}



function renderCustomers(customers) {

    renderList(customers, 'Customers', renderCustomerCard);

}



export { renderRooms, renderCustomers, renderList };
