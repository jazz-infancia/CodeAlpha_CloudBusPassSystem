document.getElementById("loginForm").addEventListener("submit", function(e){

    e.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let validUser = users.find(user =>
        user.email === email &&
        user.password === password
    );

    if(validUser){

        localStorage.setItem("loggedInUser", validUser.name);

        alert("Login Successful!");

        window.location.href = "booking.html";

    }else{

        alert("Invalid Email or Password!");

    }

});