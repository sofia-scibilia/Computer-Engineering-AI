// DOM elements and stored user data
const currentUser = JSON.parse(sessionStorage.getItem("currentUser"));
const adoptionForm = document.getElementById("adoption-form");
const adoptButton = document.getElementById("submit-adoption-form");
const customMessage = document.getElementById("custom-message");
let dogData = [];
let selectedDog = 0;

// DATA
async function fetchDogData() {
  try {
    const response = await fetch(
      "https://6af5ce66f6270fa08d68a71a.mockapi.io/pawsnpals/dogs",
    );

    if (response.ok) {
      dogData = await response.json();
      sessionStorage.setItem("dogData", JSON.stringify(dogData));
      return dogData;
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

// FORM SETUP
function getDogsOptions(dogData, selectedDog) {
  const dogSelect = document.getElementById("chosen-dog");
  dogData.forEach((dog) => {
    const option = document.createElement("option");
    option.value = dog.name;
    option.textContent = dog.name;
    dogSelect.appendChild(option);
  });

  // Preselect the dog when the user arrived here from an "Adopt now" button.
  if (selectedDog !== 0) {
    const selectedDogData = dogData.find((dog) => dog.id === selectedDog);
    if (selectedDogData) {
      dogSelect.value = selectedDogData.name;
    }
  }
}

function getLoggedUserData() {
  const name = document.getElementById("name");
  const email = document.getElementById("email");

  if (sessionStorage.getItem("loggedUserId") !== null) {
    name.value = currentUser.firstName + " " + currentUser.lastName;
    email.value = currentUser.email;
  }
}

// FORM VALIDATION AND SUBMISSION
function verifyForm(e) {
  resetCustomMessage();
  e.preventDefault();
  const errors = [];

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const chosenDog = document.getElementById("chosen-dog");

  name.setCustomValidity("");
  email.setCustomValidity("");
  chosenDog.setCustomValidity("");

  if (!name.checkValidity()) {
    name.setCustomValidity("Name is required");
    name.classList.add("invalid");
    errors.push(name.validationMessage);
  } else {
    name.classList.remove("invalid");
    resetCustomMessage();
  }

  if (!email.checkValidity()) {
    email.setCustomValidity("Email is required");
    email.classList.add("invalid");
    errors.push(email.validationMessage);
  } else {
    email.classList.remove("invalid");
    resetCustomMessage();
  }

  if (!chosenDog.checkValidity()) {
    chosenDog.setCustomValidity("Dog is required");
    chosenDog.classList.add("invalid");
    errors.push(chosenDog.validationMessage);
  } else {
    chosenDog.classList.remove("invalid");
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

function submitAdoptionForm(e) {
  resetCustomMessage();
  e.preventDefault();

  const validation = verifyForm(e);

  if (!validation) {
    customMessage.style.display = "block";
    customMessage.classList.add("error");
    customMessage.innerText = "Please, fill in the form.";
  } else {
    resetCustomMessage();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const chosenDog = document.getElementById("chosen-dog").value;
    const formData = {
      name: name,
      email: email,
      chosenDog: chosenDog,
    };

    console.log("Form data submitted:" + JSON.stringify(formData));

    customMessage.style.display = "block";
    customMessage.classList.add("success");
    customMessage.innerText = `Success!\n\nYou submitted the following data:\n\nName: ${name}\nEmail: ${email}\nSelected dog: ${chosenDog}`;
  }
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
  if (sessionStorage.getItem("dogData") === null) {
    dogData = await fetchDogData();
  } else {
    dogData = sessionStorage.getItem("dogData");
    dogData = JSON.parse(dogData);
  }
  if (sessionStorage.getItem("loggedUserId") === null) {
    loggedUserId = null;
    const confirmed = confirm("Login to send an adoption request!");
    if (confirmed) {
      window.location.href = "login.html";
    }
  } else {
    loggedUserId = sessionStorage.getItem("loggedUserId");
  }
  if (sessionStorage.getItem("selectedDog") === null) {
    selectedDog = 0;
  } else {
    selectedDog = sessionStorage.getItem("selectedDog");
  }
  getDogsOptions(dogData, selectedDog);
  getLoggedUserData();
  adoptionForm.addEventListener("submit", submitAdoptionForm);
  adoptionForm.addEventListener("input", verifyForm);
};
