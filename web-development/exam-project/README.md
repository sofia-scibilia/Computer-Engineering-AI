# Paws&Pals

A responsive multi-page web application for browsing adoptable dogs, saving favourites and sending adoption requests.

**Course:** Web Development, Bachelor's Degree in Computer Engineering and AI, Epicode Institute of Technology

**Student:** Sofia Scibilia – s00045024

## Overview

Paws&Pals is built with plain HTML, CSS and JavaScript, with no frameworks or build step. Dog and user data come from an external REST API ([MockAPI](https://mockapi.io/)) through the Fetch API. Authentication is **simulated** on the client, and the session is kept in `sessionStorage`.

To run it, open `html/index.html` in a browser (an internet connection is needed for the API, icons and fonts). A demo account is available: `johndoe@gmail.com` / `123456789Jj?`. Alternatively, create one from the Sign up page.

## Requirements coverage

| Requirement               | Implementation                                                                                                                                                                                                                                   |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| HTML5 semantic elements   | `header`, `nav`, `main`, `section`, `article` (dog cards) and `footer` on every page                                                                                                                                                             |
| At least four pages       | Seven: `index`, `dogs`, `favourites`, `adopt`, `signup`, `login`, `profile`                                                                                                                                                                      |
| Navigation menu           | Shared navbar with the current page highlighted. Icons only on small screens, icons plus labels on desktop                                                                                                                                       |
| User profile page         | `profile.html` shows name, surname, email and avatar from the session, with a logout button. Guests see a "not logged in" state                                                                                                                  |
| Two forms with validation | **Sign up** (password pattern, confirmation match, duplicate-email check), **Adoption request** (required fields) and **Login**. Errors are shown per field and in a message box. Submitted data is printed to the browser console (no password) |
| SEO metadata _(optional)_ | Page-specific `<title>`, `lang` attribute, viewport and favicon                                                                                                                                                                                  |
| Flexbox                   | Card grid, navbar, footer and form layout. CSS Grid is used for the desktop hero and forms                                                                                                                                                       |
| Media queries             | Four layouts: mobile landscape, tablet portrait, tablet landscape and laptop/desktop (≥ 1281 px)                                                                                                                                                 |
| Animations _(optional)_   | Hero fade-in, card lift on hover, button hover, message banners sliding in, and a "pop" on the favourite heart.                                                                                                                                  |
| Event listeners           | `submit`, `input`, `click` and `load` for forms, favourites, "See more", "Adopt now" and logout                                                                                                                                                  |
| Dynamic DOM editing       | Cards are created from API data, "See more" appends more, favourite cards are removed live, the dog `<select>` is populated from the API, and empty or logged-out states replace the page content                                                |
| User feedback             | Success and error banners, red highlighting of invalid fields, and a prompt to log in when a guest tries a restricted action                                                                                                                     |
| Simulated login           | Credentials are checked against the `/users` endpoint. The result is stored in `sessionStorage` and drives the UI (see below)                                                                                                                    |
| Fetch API                 | Asynchronous `GET`, `POST` and `PUT` with `async/await`, `try/catch` and user-visible error messages                                                                                                                                             |

### Guest vs logged-in UI

| Feature                   | Guest                          | Logged in                                                    |
| ------------------------- | ------------------------------ | ------------------------------------------------------------ |
| Heart button on dog cards | Prompts to log in              | Adds or removes the dog and saves it to the user via the API |
| Favourites page           | "You are not logged in" screen | List of the user's favourite dogs                            |
| Profile page              | "You are not logged in" screen | Personal details and logout                                  |
| Adoption form             | Prompts to log in              | Name and email pre-filled                                    |

## API

Base URL: `https://6af5ce66f6270fa08d68a71a.mockapi.io/pawsnpals`

| Method | Endpoint     | Used for                                                   |
| ------ | ------------ | ---------------------------------------------------------- |
| GET    | `/dogs`      | Dog list (cached in `sessionStorage` after the first load) |
| GET    | `/users`     | Login check and duplicate-email check                      |
| GET    | `/users/:id` | Reading a user's favourites                                |
| POST   | `/users`     | Sign up                                                    |
| PUT    | `/users/:id` | Saving favourites                                          |

## Structure

```text

css/style.css single stylesheet, organised by section

html/ one file per page

js/ one script per page

img/ logo, favicon, hero and placeholder images

```

## Design notes and limitations

- **Simulated authentication.** Passwords are stored in plain text in the mock API and compared in the browser.
- **`sessionStorage`** was chosen so that the simulated session ends when the tab is closed.
- **Form submission is simulated.** The data is printed to the browser console, the closest client-side equivalent of a terminal, and is not sent anywhere. Adoption requests are not stored.

## Screenshots

Home (desktop)
![Home](screenshots/home-desktop.png)

Dog gallery
![Dog gallery](screenshots/dogs.png)

Sign up validation errors
![Sign up validation|700](screenshots/signup-validation.png)

Adoption form with the console output
![Adoption form and console|700](screenshots/adopt-console.png)

Logged-in profile
![Profile](screenshots/profile-logged.png)

Mobile layout
![Mobile layout](screenshots/home-mobile.png)

Tablet layout
![Tablet layout](screenshots/home-tablet.png)
