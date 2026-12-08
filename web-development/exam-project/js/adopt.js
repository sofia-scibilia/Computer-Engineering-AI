const currentUser = JSON.parse(sessionStorage.getItem("currentUser"));
const adoptButton = document.getElementById("submit-adoption-form");
const customMessage = document.getElementById("custom-message");
const submitFormFunc = () => submitAdoptionForm(e);
let favourites = [];
let dogData = [];
let dogName = "";
let dogAge = null;
let dogId = null;
let dogImage = "img/placeholder.jpeg";
let selectedDog = 0;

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

function getDogsOptions(dogData, selectedDog) {
  const dogSelect = document.getElementById("chosen-dog");
  dogData.forEach((dog) => {
    const option = document.createElement("option");
    option.value = dog.name;
    option.textContent = dog.name;
    dogSelect.appendChild(option);
  });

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
  const phone = document.getElementById("phone");

  if (sessionStorage.getItem("loggedUserId") !== null) {
    name.value = currentUser.firstName + " " + currentUser.lastName;
    email.value = currentUser.email;
  }
}

function submitAdoptionForm(e) {
  resetCustomMessage();
  e.preventDefault();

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
  customMessage.innerText = `Success! \n \n You submitted the following data: \n \n Name: ${name} \n Email: ${email} \n Selected dog: ${chosenDog}`;
}

function resetCustomMessage() {
  customMessage.style.display = "none";
  customMessage.innerText = "";
  customMessage.classList.remove("error");
  customMessage.classList.remove("success");
}

window.onload = async function () {
  if (sessionStorage.getItem("dogData") === null) {
    dogData = await fetchDogData();
    return;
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
  adoptButton.addEventListener("click", submitAdoptionForm);
};
