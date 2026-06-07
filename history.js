let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

let table = document.getElementById("historyTable");

if(bookings.length === 0){

    table.innerHTML = `
        <tr>
            <td colspan="6">No Bookings Found</td>
        </tr>
    `;
}
else{

    bookings.forEach(function(booking){

        table.innerHTML += `
            <tr>
                <td>${booking.ticketID}</td>
                <td>${booking.passengerName}</td>
                <td>${booking.source}</td>
                <td>${booking.destination}</td>
                <td>${booking.passType}</td>
                <td>₹${booking.fare}</td>
            </tr>
        `;

    });

}