const flexContainer = document.getElementById("flex-container-dogs");
const cards = document.getElementsByClassName("card");
const seeMoreButton = document.getElementById("see-more");
const customMessage = document.getElementById("custom-message");
let loggedUserId = null;
let dogData = [];
let dogName = "";
let dogAge = null;
let dogImage = "";
let selectedDog = 0;
let favourites = [];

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
    customMessage.classList.add("error");
    customMessage.innerText = error.message;
    seeMoreButton.remove();
  }
}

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

    newCard.innerHTML = `<div class="img-wrapper">
                <img src="${dogImage}" alt="${dogName}.jpg" />
                <button class="btn favourite"><i class="bi bi-heart" aria-label="Add to favourites"></i></button> 
              </div>         
              <p>Name: ${dogName}</p>
              <p>Age: ${dogAge}</p>
              <p>ID: ${dogId}</p>
              <a href="adopt.html" class="btn adopt">Adopt now</a>`;

    const adoptButton = newCard.children[4];
    const addFavourite = newCard.children[0].children[1];

    adoptButton.addEventListener(
      "click",
      (event) => (selectedDog = retrieveDogData(event, dogId)),
    );

    addFavourite.addEventListener("click", (event) =>
      addFavourites(event, favourites),
    );

    flexContainer.appendChild(newCard);
  }
}

// retrieve dog data when clicking on "Adopt now"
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
  const favouriteCard = target.parentElement.parentElement;
  dogId = parseInt(favouriteCard.children[3].innerText.substring(4));

  if (loggedUserId != null) {
    if (favourites.includes(dogId)) {
      target.classList.toggle("bi-heart");
      favourites.splice(favourites.indexOf(dogId), 1);
      favourites.sort(function (a, b) {
        return a - b;
      });
    } else {
      target.classList.toggle("bi-heart-fill");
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
      const updatedUserData = await response.json();
    } catch (error) {
      console.log(error.message);
    }
  } else {
    const confirmed = confirm("Login to add dogs to favourites!");
    if (confirmed) {
      window.location.href = "login.html";
    }
  }
}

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
      console.log(error.message);
    }
  } else {
    return [];
  }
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
  } else {
    loggedUserId = sessionStorage.getItem("loggedUserId");
    favourites = await fetchLoggedUserFavourites();
  }
  createCard(dogData, favourites);
};
