# 🎬 Movie Finder Project

A simple, data-driven web application that helps users discover movies by filtering through multiple genres.

## 🚀 Live Demo

[Click here to try the live app!](https://neerajreddy28.github.io/Movie-Finder-Project/)**


## 📸 Screenshot

![Screenshot of the Movie Finder app in action]('Screenshot .png')

*(We will add this screenshot in the next step. This placeholder is fine for now.)*

---

## 🎯 The Problem & The Solution

This project was built to solve a common "business problem" for any group entertainment: 

We've all been there: it's Friday night, you're with friends, and you spend 45 minutes scrolling through streaming apps arguing about what to watch. By the time you pick, the "movie night" feeling is gone.

This tool is a Version 1 solution. It helps users solve this problem by:
1.  **Providing clear** options by fetching all 19 official movie genres from a live API.
2.  **Allowing for complex filtering** (e.g., finding movies that are "Action" AND "Drama").
3.  **Returning relevant results** by showing the top 20 most popular movies that match the user's specific taste.

---

## ✨ Key Features (Version 1.0)

* **Dynamic Genre Loading:** On page load, the app automatically fetches all 19 official movie genres from the TMDB API and displays them as clickable checkboxes.
* **Multi-Genre Filtering:** Users can select multiple genres to find movies that match *all* selected criteria (an 'AND' search).
* **API-Driven Results:** Clicking "Find Movies" sends a request to the TMDB `/discover` endpoint and fetches the top 20 most popular movies matching the filter.
* **Dynamic Results Display:** The app clears old results and displays the new movie posters and titles in a clean, responsive grid without needing to reload the page.

---

## 💻 Technology Used

* **HTML5:** For the core structure and content.
* **CSS3:** For all styling, using a responsive grid for the results.
* **JavaScript (ES6+):** For all application logic, including:
    * Making `async/await` API calls with `fetch()`.
    * Handling user click events.
    * Manipulating the DOM to display genres and movie results.
* **The Movie Database (TMDB) API:** Used to fetch all genre and movie data.
* **GitHub Pages:** For project deployment and hosting.

---

## 🔮 Future Plans (V2)

This V1 is a solid foundation, but to truly solve the "what to watch" problem, I plan to add:

* **Search Bar:** To find specific movies by title (e.g., to find "Baahubali").
* **Pagination:** A "Load More" button to see more than the top 20 results.
* **More Filters:** The ability to sort by rating, release year, or even streaming service.
