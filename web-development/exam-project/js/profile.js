// USER SESSION AND PAGE ELEMENTS
const loggedUserId = sessionStorage.getItem("loggedUserId");
const currentUser = JSON.parse(sessionStorage.getItem("currentUser"));
const main = document.getElementsByTagName("main")[0];

// DISPLAY PROFILE OR LOGIN MESSAGE
if (loggedUserId && currentUser && Object.keys(currentUser).length > 0) {
  main.innerHTML = `
      <section id="profile">
        <h1>Welcome back</h1>
        <h2><strong>${currentUser.firstName}</strong></h2>
        <img
          id="profile-picture"
          src="${currentUser.avatar}"
          alt="Your profile picture"
        />
        <p><strong>Name:</strong> ${currentUser.firstName}</p>
        <p><strong>Surname:</strong> ${currentUser.lastName}</p>
        <p><strong>Email:</strong> ${currentUser.email}</p>
        <button class="btn" id="logout">Logout</button>
      </section>`;

  const logoutButton = document.getElementById("logout");
  logoutButton.addEventListener("click", logout);
} else {
  main.innerHTML = `
      <section id="profile-error">
        <h1>Something went wrong</h1>
        <p id="custom-message" class="error">It seems like you are not logged in</p>
        <img src="../img/no-login.jpeg" alt="A dog with a lock: you are not logged in">
        <a class="btn" href="login.html">Login here</a>
      </section>`;
  const customMessage = document.getElementById("custom-message");
  customMessage.style.display = "block";
}

// LOGOUT
function logout() {
  sessionStorage.removeItem("currentUser");
  sessionStorage.removeItem("loggedUserId");
  window.location.href = "login.html";
}
