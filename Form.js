function validateForm() {
    var username = document.getElementById("username").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    var errorMessage = document.getElementById("error-message");

    // Clear any previous error messages
    errorMessage.innerHTML = "";

    if (username === "") {
        errorMessage.innerHTML = "Username is required.";
        return false;
    }
    if (email === "") {
        errorMessage.innerHTML = "Email is required.";
        return false;
    }
    // Basic email validation
    var emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    if (!emailPattern.test(email)) {
        errorMessage.innerHTML = "Please enter a valid email.";
        return false;
    }
    if (password === "") {
        errorMessage.innerHTML = "Password is required.";
        return false;
    }
    if (password.length < 6) {
        errorMessage.innerHTML = "Password must be at least 6 characters long.";
        return false;
    }
    if(username.length < 3){
        errorMessage.innerHTML = "Enter valid name";
        return false;
    }

    // If validation passes, return true
    return true;
}
