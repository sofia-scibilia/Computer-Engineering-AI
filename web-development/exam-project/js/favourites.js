// DOM ELEMENTS AND PAGE STATE
const main = document.getElementsByTagName("main")[0];
let loggedUserId = null;
let favourites = [];
let dogData = [];
let dogName = "";
let dogAge = null;
let dogId = null;
let dogImage = "../img/placeholder.jpeg";

// DATA
// Retrieve dog data from the API before rendering the favourites list.
async function fetchDogData() {
  const customMessage = document.getElementById("custom-message");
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

// CARD GENERATION
function createCard(data, favourites) {
  for (let i = 0; i < favourites.length; i++) {
    const newCard = document.createElement("article");
    const flexContainer = document.getElementById("flex-container-dogs");

    newCard.classList.add("card");

    if (data.length !== 0) {
      dogId = favourites[i];
      dogAge = data[favourites[i] - 1].age;
      dogName = data[favourites[i] - 1].name;
      dogImage = data[favourites[i] - 1].url;
    } else {
      dogId = null;
      dogName = "";
      dogAge = "";
      dogImage = "../img/placeholder.jpeg";
    }

    newCard.innerHTML = `<div class="img-wrapper">
                <img src="${dogImage}" alt="${dogName}.jpg" />
                <button class="btn favourite"><i class="bi bi-heart-fill" aria-label="Remove from favourites"></i></button> 
              </div>
              <p>Name: ${dogName}</p>
              <p>Age: ${dogAge}</p>
              <p>ID: ${dogId}</p>
              
              <button class="btn adopt">Adopt now</button>`;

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

async function addFavourites(event, favourites) {
  event.preventDefault();
  const target = event.currentTarget;
  const heart = target.children[0];
  const favouriteCard = target.parentElement.parentElement;
  dogId = parseInt(favouriteCard.children[3].innerText.substring(4));

  heart.classList.remove("bi-heart-fill");
  heart.classList.add("bi-heart");
  target.setAttribute("aria-label", "Add to favourites");
  favouriteCard.remove();
  favourites.splice(favourites.indexOf(dogId), 1);
  favourites.sort(function (a, b) {
    return a - b;
  });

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
        "An error occured when loading the page, please try again.",
      );
    }
  } catch (error) {
    const customMessage = document.createElement("p");
    customMessage.style.display = "block";
    customMessage.classList.add("error");
    customMessage.innerText = error.message;
    main.appendChild(customMessage);
  }

  if (favourites.length < 1) {
    main.innerHTML = ` <h1>Ops!</h1>
    <section>
        <p id="custom-message" class="error">It seems you don't have any favourite dogs yet.</p>
        <a class="btn" href="dogs.html">Browse all dogs</a>
      </section>`;
    const customMessage = document.getElementById("custom-message");
    customMessage.style.display = "block";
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
      const customMessage = document.getElementById("custom-message");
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
    main.innerHTML = `<section id="profile-error">
        <h1>Something went wrong</h1>
        <p id="custom-message" class="error">It seems like you are not logged in</p>
        <img src="../img/no-login.jpeg" alt="A dog with a lock: you are not logged in">
        <a class="btn" href="login.html">Login here</a>
      </section>`;
    const customMessage = document.getElementById("custom-message");
    customMessage.style.display = "block";
  } else {
    loggedUserId = sessionStorage.getItem("loggedUserId");
    favourites = await fetchLoggedUserFavourites();
    if (favourites.length > 0) {
      main.innerHTML = ` <h1>Browse your favourite dogs</h1>
    <section class="library">
        <div class="flex-container" id="flex-container-dogs"></div>
        <hr />
      </section>`;
      createCard(dogData, favourites);
    } else {
      loggedUserId = sessionStorage.getItem("loggedUserId");
      main.innerHTML = ` <h1>Ops!</h1>
    <section id="favourites-empty">
        <p id="custom-message" class="error">It seems you don't have any favourite dogs yet.</p>
        <a class="btn" href="dogs.html">Browse all dogs</a>
      </section>`;
      const customMessage = document.getElementById("custom-message");
      customMessage.style.display = "block";
    }
  }
};
