// DOM ELEMENTS AND PAGE STATE
const flexContainer = document.getElementById("flex-container-dogs");
const seeMoreButton = document.getElementById("see-more");
const customMessage = document.getElementById("custom-message");
let loggedUserId = null;
let dogData = [];
let dogName = "";
let dogAge = null;
let dogImage = "";
let favourites = [];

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
    seeMoreButton.remove();
  }
}

// CARD GENERATION
function createCard(data, favourites) {
  for (let i = 0; i < 8; i++) {
    const newCard = document.createElement("article");
    const dogId = i + 1;

    newCard.classList.add("card");

    if (!dogData.length == 0) {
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
  }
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
          "There was an error while updating your favourite dogs.\nPlease, try again.",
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
  createCard(dogData, favourites);
};
