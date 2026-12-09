// DOM ELEMENTS AND PAGE STATE
const inputEmail = document.getElementById("email");
const inputPassword = document.getElementById("password");
const loginButton = document.getElementById("submit-login");
const loginForm = document.getElementById("login-form");
const customMessage = document.getElementById("custom-message");

let loggedUserId = null;
let userData = [];

// Pass the form event and input elements to the login handler.
const loginButtonFunction = (event) =>
  submitLogin(event, inputEmail, inputPassword);

// USER DATA
async function fetchUserData() {
  try {
    const response = await fetch(
      "https://6af5ce66f6270fa08d68a71a.mockapi.io/pawsnpals/users",
    );

    if (response.ok) {
      userData = await response.json();
      sessionStorage.setItem("userData", JSON.stringify(userData));
      return userData;
    } else if (!response.ok) {
      throw new Error(
        "An error occured when loading the page. Please try again",
      );
    }
  } catch (error) {
    customMessage.style.display = "block";
    customMessage.classList.add("error");
    customMessage.innerText = error.message;
  }
}

// FORM VALIDATION
function verifyLogin() {
  resetCustomMessage();
  const errors = [];

  const email = document.getElementById("email");
  const password = document.getElementById("password");

  email.setCustomValidity("");
  password.setCustomValidity("");

  if (!email.checkValidity()) {
    email.setCustomValidity("Email is required");
    email.classList.add("invalid");
    errors.push(email.validationMessage);
  } else {
    email.classList.remove("invalid");
    resetCustomMessage();
  }

  if (!password.checkValidity()) {
    password.setCustomValidity("Password is required");
    password.classList.add("invalid");
    errors.push(password.validationMessage);
  } else {
    password.classList.remove("invalid");
    resetCustomMessage();
  }

  if (errors.length > 0) {
    customMessage.style.display = "block";
    customMessage.classList.add("error");
    customMessage.innerText = errors.join("\n\n");
    return false;
  } else {
    resetCustomMessage();
    return true;
  }
}

// LOGIN AND REDIRECTION
function submitLogin(event, inputEmail, inputPassword) {
  event.preventDefault();

  const validation = verifyLogin();

  if (!validation) {
    customMessage.style.display = "block";
    customMessage.classList.add("error");
    customMessage.innerText = "Please, fill in the form.";
  } else {
    resetCustomMessage();
    const foundUser = userData.find(
      (user) =>
        user.email === inputEmail.value &&
        user.password === inputPassword.value,
    );
    if (!foundUser) {
      customMessage.style.display = "block";
      customMessage.classList.add("error");
      customMessage.innerText =
        "No user found.\n\nTry with other credentials or create an account.";
    } else {
      loggedUserId = foundUser.id;
      loginUser(loggedUserId, foundUser);
    }
  }
}

function loginUser(loggedUserId, foundUser) {
  sessionStorage.setItem("loggedUserId", loggedUserId);
  sessionStorage.setItem("currentUser", JSON.stringify(foundUser));
  resetCustomMessage();
  customMessage.style.display = "block";
  customMessage.classList.add("success");
  customMessage.innerText =
    "Success! You are being redirected to your profile page...";
  // Prevent another login attempt while the redirect message is visible.
  loginButton.remove();
  setTimeout(() => (window.location.href = "profile.html"), 2000);
}

// MESSAGE RESET
function resetCustomMessage() {
  customMessage.style.display = "none";
  customMessage.innerText = "";
  customMessage.classList.remove("error");
  customMessage.classList.remove("success");
}

// PAGE INITIALISATION
window.onload = async function () {
  userData = await fetchUserData();
  loginButton.addEventListener("submit", loginButtonFunction);
  loginForm.addEventListener("input", verifyLogin);
};
