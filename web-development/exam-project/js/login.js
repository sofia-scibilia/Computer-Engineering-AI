const inputEmail = document.getElementById("email");
const inputPassword = document.getElementById("password");
const loginButton = document.getElementById("submit-login");
const customMessage = document.getElementById("custom-message");
const loginButtonFunction = (event) =>
  verifyLogin(event, inputEmail, inputPassword);
let loggedUserId = null;
let currentUser = {};
let userData = [];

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

function verifyLogin(event, inputEmail, inputPassword) {
  event.preventDefault();

  const foundUser = userData.find(
    (user) =>
      user.email === inputEmail.value && user.password === inputPassword.value,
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

function loginUser(loggedUserId, foundUser) {
  sessionStorage.setItem("loggedUserId", loggedUserId);
  sessionStorage.setItem("currentUser", JSON.stringify(foundUser));
  resetCustomMessage();
  customMessage.style.display = "block";
  customMessage.classList.add("success");
  customMessage.innerText =
    "Success! You are being redirected to your profile page...";
  loginButton.remove();
  setTimeout(() => (window.location.href = "profile.html"), 2000);
}

function resetCustomMessage() {
  customMessage.style.display = "none";
  customMessage.innerText = "";
  customMessage.classList.remove("error");
  customMessage.classList.remove("success");
}

window.onload = async function () {
  userData = await fetchUserData();
  loginButton.addEventListener("click", loginButtonFunction);
};
