// DOM ELEMENTS
const flexContainer = document.getElementById("flex-container-dogs");
const customMessage = document.getElementById("custom-message");
const seeMoreButton = document.getElementById("see-more");

let loggedUserId = null;
let favourites = [];
let dogIndex = 0;
let dogData = [];
let dogName = "";
let dogAge = null;
let dogImage = "../img/placeholder.jpeg";

// Keep the current index so the next batch starts after the last rendered dog.
const createCardFunction = () =>
  (dogIndex = createCard(dogData, dogIndex, favourites));

// DATA
// Retrieve dog data from the API.
// Cards are generated after the data and the user's favourites are loaded.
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
    seeMoreButton.remove();
  }
}

// CARD GENERATION
function createCard(data, dogIndex, favourites) {
  let dogIndexStart = 0;
  let dogIndexEnd = dogIndexStart + 8;

  if (dogIndex !== 0) {
    if (dogIndex % 2 === 0) {
      dogIndexStart = dogIndex + 1;
      dogIndexEnd = dogIndexStart + 7;
      resetCustomMessage();
    } else if (dogIndex > 94) {
      dogIndexStart = dogIndex + 1;
      dogIndexEnd = 100;
      customMessage.style.display = "block";
      customMessage.classList.add("error");
      customMessage.innerText = "Ops! \n \n There are no more dogs to see";
      seeMoreButton.remove();
    } else {
      dogIndexStart = dogIndex + 1;
      dogIndexEnd = dogIndexStart + 8;
      resetCustomMessage();
    }
  }

  for (let i = dogIndexStart; i < dogIndexEnd; i++) {
    const newCard = document.createElement("article");
    const dogId = i + 1;

    newCard.classList.add("card");

    if (!data.length == 0) {
      dogAge = data[i].age;
      dogName = data[i].name;
      dogImage = data[i].url;
    } else {
      dogName = "";
      dogAge = "";
      dogImage = "../img/placeholder.jpeg";
    }

    if (favourites.includes(dogId)) {
      newCard.innerHTML = `<div class="img-wrapper">
                <img src="${dogImage}" alt="${dogName}, adoptable dog looking for a home" />
                <button class="btn favourite"><i class="bi bi-heart-fill" aria-label="Remove from favourites"></i></button> 
              </div>
              <p>Name: ${dogName}</p>
              <p>Age: ${dogAge}</p>
              <p>ID: ${dogId}</p>
              
              <button class="btn adopt">Adopt now</button>`;
    } else {
      newCard.innerHTML = `<div class="img-wrapper">
                <img src="${dogImage}" alt="${dogName}, adoptable dog looking for a home" />
                <button class="btn favourite" aria-label="Add to favourites"><i class="bi bi-heart"></i></button> 
              </div>
              <p>Name: ${dogName}</p>
              <p>Age: ${dogAge}</p>
              <p>ID: ${dogId}</p>
              
              <button class="btn adopt">Adopt now</button>`;
    }

    const adoptButton = newCard.children[4];
    const addFavourite = newCard.children[0].children[1];

    adoptButton.addEventListener("click", (event) => retrieveDogData(event));

    addFavourite.addEventListener("click", (event) =>
      addFavourites(event, favourites),
    );

    flexContainer.appendChild(newCard);
    dogIndex = i;
  }

  return dogIndex;
}

// CARD ACTIONS
// Retrieve the selected dog's ID before opening the adoption form.
function retrieveDogData(event) {
  event.preventDefault();
  const target = event.currentTarget;
  const favouriteCard = target.parentElement;
  dogId = parseInt(favouriteCard.children[3].innerText.substring(4));

  sessionStorage.setItem("selectedDog", dogId);
  window.location.href = "adopt.html";
}

// add or remove the clicked card from favourites associated with the logged user
async function addFavourites(event, favourites) {
  event.preventDefault();
  const target = event.currentTarget;
  const heart = target.children[0];
  const favouriteCard = target.parentElement.parentElement;
  dogId = parseInt(favouriteCard.children[3].innerText.substring(4));

  if (loggedUserId != null) {
    if (favourites.includes(dogId)) {
      heart.classList.add("bi-heart");
      heart.classList.remove("bi-heart-fill");
      target.setAttribute("aria-label", "Add to favourites");
      favourites.splice(favourites.indexOf(dogId), 1);
      favourites.sort(function (a, b) {
        return a - b;
      });
    } else {
      heart.classList.toggle("bi-heart-fill");
      heart.classList.remove("bi-heart");
      target.setAttribute("aria-label", "Remove from favourites");
      favourites.push(dogId);
      favourites.sort(function (a, b) {
        return a - b;
      });
    }

    try {
      const response = await fetch(
        `https://6af5ce66f6270fa08d68a71a.mockapi.io/pawsnpals/users/${loggedUserId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ favourites: favourites }),
        },
      );
      if (!response.ok) {
        throw new Error(
          "There was an error updating your favourite dogs.\nPlease try again",
        );
      }
    } catch (error) {
      customMessage.style.display = "block";
      customMessage.classList.add("error");
      customMessage.innerText = error.message;
    }
  } else {
    const confirmed = confirm("Login to add dogs to favourites!");
    if (confirmed) {
      window.location.href = "login.html";
    }
  }
}

// USER FAVOURITES
async function fetchLoggedUserFavourites() {
  if (loggedUserId != null) {
    try {
      const response = await fetch(
        `https://6af5ce66f6270fa08d68a71a.mockapi.io/pawsnpals/users/${loggedUserId}`,
      );
      if (response.ok) {
        const userData = await response.json();
        favourites = userData.favourites;
        return favourites;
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
  } else {
    return [];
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
  } else {
    loggedUserId = sessionStorage.getItem("loggedUserId");
    favourites = await fetchLoggedUserFavourites();
  }
  dogIndex = createCard(dogData, dogIndex, favourites);
  seeMoreButton.addEventListener("click", createCardFunction);
};
