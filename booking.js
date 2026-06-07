document.getElementById("bookingForm").addEventListener("submit", function(e){

    e.preventDefault();

    let passengerName = document.getElementById("passengerName").value;
    let source = document.getElementById("source").value;
    let destination = document.getElementById("destination").value;
    let passType = document.getElementById("passType").value;

    let fare = 0;

    if(passType === "Daily"){
        fare = 50;
    }
    else if(passType === "Weekly"){
        fare = 250;
    }
    else if(passType === "Monthly"){
        fare = 800;
    }

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    let duplicateBooking = bookings.find(booking =>
        booking.passengerName === passengerName &&
        booking.source === source &&
        booking.destination === destination &&
        booking.passType === passType
    );

    if(duplicateBooking){
        alert("Duplicate Booking Found!");
        return;
    }

    let ticketID = "BUS" + Math.floor(Math.random() * 100000);

    let bookingData = {
        ticketID: ticketID,
        passengerName: passengerName,
        source: source,
        destination: destination,
        passType: passType,
        fare: fare
    };

    bookings.push(bookingData);

    localStorage.setItem("bookings", JSON.stringify(bookings));

    alert(
        "Booking Successful!\n\n" +
        "Ticket ID: " + ticketID +
        "\nFare: ₹" + fare
    );

    document.getElementById("bookingForm").reset();

});