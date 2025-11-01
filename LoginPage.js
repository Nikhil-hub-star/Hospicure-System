document.addEventListener("DOMContentLoaded", function () {
  const usernameInput = document.querySelector('.login-page-input input[type="text"]');
  const passwordInput = document.querySelector('.login-page-input input[type="password"]');
  const loginButton = document.querySelector('.Loginpage-login');

  loginButton.addEventListener("click", function (event) {
      const username = usernameInput.value.trim();
      const password = passwordInput.value.trim();

      if (username === "" || password === "") {
          event.preventDefault();
          alert("Both Username and Password are required!");
      } else {
          alert("Login successful!");
      }
  });
});