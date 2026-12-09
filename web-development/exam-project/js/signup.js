// DOM ELEMENTS AND PAGE STATE
let newUser = {};
let loggedUserId = null;
const signupForm = document.getElementById("signup-form");
const signupButton = document.getElementById("submit-signup");
const inputName = document.getElementById("name");
const inputSurname = document.getElementById("surname");
const inputEmail = document.getElementById("email");
const inputPassword = document.getElementById("password");
const inputConfirmPassword = document.getElementById("confirm-password");
const loginRedirectSection = document.getElementById("login-redirect");
const customMessage = document.getElementById("custom-message");

let userData = [];

// Pass the current account data to the signup submission handler.
const signupButtonFunction = (event) =>
  verifySignup(event, loggedUserId, userData);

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
    customMessage.classList.add("error");
    customMessage.innerText = error.message;
    setTimeout(resetCustomMessage, 2000);
  }
}

// CREATE ACCOUNT
async function createUser(newUser) {
  try {
    const response = await fetch(
      "https://6af5ce66f6270fa08d68a71a.mockapi.io/pawsnpals/users",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      },
    );
    if (response.ok) {
      userData = await fetchUserData();
      return userData;
    } else if (!response.ok) {
      throw new Error(
        "An error occured when loading the page. Please try again",
      );
    }
  } catch (error) {
    customMessage.classList.add("error");
    customMessage.innerText = error.message;
    setTimeout(resetCustomMessage, 2000);
  }
}

// SIGNUP SUBMISSION
async function verifySignup(event, loggedUserId, userData) {
  event.preventDefault();

  let foundUser = userData.find(
    (user) => user.email === inputEmail.value.trim(),
  );
  if (!foundUser) {
    newUser = {
      lastName: inputSurname.value.trim(),
      firstName: inputName.value.trim(),
      favourites: [],
      createdAt: new Date().toISOString(),
      password: inputPassword.value.trim(),
      email: inputEmail.value.trim(),
    };

    loggedUserId = userData.length + 1;
    await createUser(newUser);

    // Fetch again so the newly created account has its API-generated ID and data.
    userData = await fetchUserData();
    foundUser = userData.find((user) => user.email === inputEmail.value.trim());

    customMessage.style.display = "block";
    customMessage.classList.add("success");
    customMessage.innerText =
      "Success! You are being redirected to your profile page...";

    signupButton.remove();
    loginRedirectSection.remove();
    inputName.disabled = true;
    inputSurname.disabled = true;
    inputEmail.disabled = true;
    inputPassword.disabled = true;
    inputConfirmPassword.disabled = true;

    setTimeout(() => loginRedirection(loggedUserId, foundUser), 2000);
  } else {
    const confirmed = confirm(
      "There is already an account associated with this email, would you like to login?",
    );
    if (confirmed) {
      window.location.href = "login.html";
    }
  }
  return userData;
}

// LOGIN REDIRECTION
function loginRedirection(loggedUserId, foundUser) {
  sessionStorage.setItem("loggedUserId", loggedUserId);
  sessionStorage.setItem("currentUser", JSON.stringify(foundUser));
  window.location.href = "profile.html";
}

// FORM VALIDATION
function verifyCustomValidity() {
  inputName.setCustomValidity("");
  inputSurname.setCustomValidity("");
  inputEmail.setCustomValidity("");
  inputPassword.setCustomValidity("");
  inputConfirmPassword.setCustomValidity("");
  const errors = [];

  // checks if name is empty and displays a custom message to inform the user
  if (!inputName.checkValidity()) {
    inputName.setCustomValidity("Name is required.");
    inputName.classList.add("invalid");
    errors.push(inputName.validationMessage);
  } else {
    inputName.classList.remove("invalid");
    inputName.value =
      inputName.value.charAt(0).toUpperCase() + inputName.value.slice(1);
    resetCustomMessage();
  }

  // checks if surname is empty only if email has been inserted and displays a custom message to inform the user
  if (!inputSurname.checkValidity() && inputEmail.value !== "") {
    inputSurname.setCustomValidity("Surname is required.");
    inputSurname.classList.add("invalid");
    errors.push(inputSurname.validationMessage);
  } else {
    inputSurname.classList.remove("invalid");
    inputSurname.value =
      inputSurname.value.charAt(0).toUpperCase() + inputSurname.value.slice(1);
    resetCustomMessage();
  }

  if (!inputEmail.checkValidity() && inputPassword.value !== "") {
    inputEmail.setCustomValidity("Email is required.");
    inputEmail.classList.add("invalid");
    errors.push(inputEmail.validationMessage);
  } else {
    inputEmail.classList.remove("invalid");
    resetCustomMessage();
  }

  if (inputPassword.validity.patternMismatch) {
    inputPassword.setCustomValidity(
      "Password must contain at least one lowercase letter, one uppercase letter, one number and one special character.",
    );
    inputPassword.classList.add("invalid");
    errors.push(inputPassword.validationMessage);
  } else {
    inputPassword.classList.remove("invalid");
    resetCustomMessage();
  }

  if (
    inputPassword.value !== "" &&
    inputConfirmPassword.value !== "" &&
    inputPassword.value !== inputConfirmPassword.value
  ) {
    inputConfirmPassword.setCustomValidity("The two passwords do not match.");
    inputConfirmPassword.classList.add("invalid");
    errors.push(inputConfirmPassword.validationMessage);
  } else {
    inputConfirmPassword.classList.remove("invalid");
    resetCustomMessage();
  }

  if (errors.length > 0) {
    customMessage.style.display = "block";
    customMessage.classList.add("error");
    customMessage.innerText = errors.join("\n \n");
  } else {
    resetCustomMessage();
  }
}

// MESSAGE RESET
function resetCustomMessage() {
  customMessage.innerText = "";
  customMessage.classList.remove("error");
  customMessage.classList.remove("success");
  customMessage.style.display = "none";
}

// PAGE INITIALISATION
window.onload = async function () {
  userData = await fetchUserData();
  signupForm.addEventListener("submit", signupButtonFunction);
  signupForm.addEventListener("input", verifyCustomValidity);
  resetCustomMessage();
};
