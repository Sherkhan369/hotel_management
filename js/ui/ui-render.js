






function renderList(items, title, cardRenderer, addForm) {



    const content = document.getElementById('content');



    const itemsHtml = items.map(cardRenderer).join('');



    content.innerHTML = `



        <h2>${title}</h2>



        <div id="add-form-container"></div>



        <button id="add-btn">Add ${title}</button>



        <div class="item-list">${itemsHtml}</div>



    `;



    if (addForm) {



        document.getElementById('add-btn').addEventListener('click', () => {



            document.getElementById('add-form-container').innerHTML = addForm;



        });



    }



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



    const addRoomForm = `



        <form id="add-room-form">



            <h3>Add New Room</h3>



            <label for="category">Category:</label>



            <input type="text" id="category" required>



            <label for="price">Price:</label>



            <input type="number" id="price" required>



            <label for="status">Status:</label>



            <select id="status">



                <option value="Available">Available</option>



                <option value="Booked">Booked</option>



                <option value="Under Maintenance">Under Maintenance</option>



            </select>



            <button type="submit">Add</button>



        </form>



    `;



    renderList(rooms, 'Rooms', renderRoomCard, addRoomForm);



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




