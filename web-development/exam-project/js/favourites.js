const flexContainer = document.getElementById("flex-container-dogs");
const cards = document.getElementsByClassName("card");
const seeMoreButton = document.getElementById("see-more");
let loggedUserId = null;
let favourites = [];
let dogData = [];
let dogName = "";
let dogAge = null;
let dogId = null;
let dogImage = "img/placeholder.jpeg";
let selectedDog = 0;

// retrieve data from the API and generate cards with them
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
    console.log(error.message);
  }
}

// function createCard(data, dogIndex, favourites) {
//   let dogIndexStart = 0;
//   let dogIndexEnd = dogIndexStart + 8;

//   if (!dogIndex == 0) {
//     if (dogIndex % 2 === 0) {
//       dogIndexStart = dogIndex + 1;
//       dogIndexEnd = dogIndexStart + 7;
//     } else if (dogIndex > 94) {
//       dogIndexStart = dogIndex + 1;
//       dogIndexEnd = 100 - dogIndex;
//     } else {
//       dogIndexStart = dogIndex + 1;
//       dogIndexEnd = dogIndexStart + 8;
//     }
//   }

//   for (let i = dogIndexStart; i < dogIndexEnd; i++) {
//     const newCard = document.createElement("article");
//     const dogId = i + 1;

//     newCard.classList.add("card");

//     if (!data.length == 0) {
//       dogAge = data[i].age;
//       dogName = data[i].name;
//       dogImage = data[i].url;
//     } else {
//       dogName = "";
//       dogAge = "";
//       dogImage = "img/placeholder.jpeg";
//     }

//     if (favourites.includes(dogId)) {
//       newCard.innerHTML = `<div class="img-wrapper">
//                 <img src="${dogImage}" alt="${dogName}.jpg" />
//                 <button class="btn favourite"><i class="bi bi-heart-fill" aria-hidden="true"></i></button>
//               </div>
//               <p>Name: ${dogName}</p>
//               <p>Age: ${dogAge}</p>
//               <p>ID: ${dogId}</p>

//               <button class="btn adopt">Adopt now</button>`;
//     } else {
//       newCard.innerHTML = `<div class="img-wrapper">
//                 <img src="${dogImage}" alt="${dogName}.jpg" />
//                 <button class="btn favourite"><i class="bi bi-heart" aria-hidden="true"></i></button>
//               </div>
//               <p>Name: ${dogName}</p>
//               <p>Age: ${dogAge}</p>
//               <p>ID: ${dogId}</p>

//               <button class="btn adopt">Adopt now</button>`;
//     }

//     const adoptButton = newCard.children[3];
//     const addFavourite = newCard.children[0].children[1];

//     adoptButton.addEventListener(
//       "click",
//       (event) => (selectedDog = retrieveDogData(event, dogId)),
//     );

//     addFavourite.addEventListener("click", (event) =>
//       addFavourites(event, dogId, favourites),
//     );

//     flexContainer.appendChild(newCard);
//     dogIndex = i;
//   }

//   if (dogIndex === 100) {
//     seeMoreButton.removeEventListener("click", createCardFunction);
//     alert("There are no more dogs to see!");
//   }
//   return dogIndex;
// }

// add the clicked card to favourites associated with the logged user

function createCard(data, favourites) {
  for (let i = 0; i < favourites.length; i++) {
    const newCard = document.createElement("article");

    newCard.classList.add("card");

    if (!data.length == 0) {
      dogId = favourites[i];
      dogAge = data[favourites[i] - 1].age;
      dogName = data[favourites[i] - 1].name;
      dogImage = data[favourites[i] - 1].url;
    } else {
      dogId = null;
      dogName = "";
      dogAge = "";
      dogImage = "img/placeholder.jpeg";
    }

    newCard.innerHTML = `<div class="img-wrapper">
                <img src="${dogImage}" alt="${dogName}.jpg" />
                <button class="btn favourite"><i class="bi bi-heart-fill" aria-hidden="true"></i></button> 
              </div>
              <p>Name: ${dogName}</p>
              <p>Age: ${dogAge}</p>
              <p>ID: ${dogId}</p>
              
              <button class="btn adopt">Adopt now</button>`;

    const adoptButton = newCard.children[4];
    const addFavourite = newCard.children[0].children[1];

    adoptButton.addEventListener(
      "click",
      (event) => (selectedDog = retrieveDogData(event)),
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
  console.log(dogId);
  window.location.href = "adopt.html";
}

async function addFavourites(event, favourites) {
  event.preventDefault();
  const target = event.currentTarget;
  const favouriteCard = target.parentElement.parentElement;
  dogId = parseInt(favouriteCard.children[3].innerText.substring(4));

  if (loggedUserId != null) {
    target.classList.toggle("bi-heart");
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

// functions to execute ONLOAD
window.onload = async function () {
  if (sessionStorage.getItem("dogData") === null) {
    dogData = await fetchDogData();
  } else {
    dogData = sessionStorage.getItem("dogData");
    dogData = JSON.parse(dogData);
  }
  if (sessionStorage.getItem("loggedUserId") === null) {
    loggedUserId = null;
    const confirmed = confirm("Login to add dogs to favourites!");
    if (confirmed) {
      window.location.href = "login.html";
    }
  } else {
    loggedUserId = sessionStorage.getItem("loggedUserId");
    favourites = await fetchLoggedUserFavourites();
  }
  createCard(dogData, favourites);
};
