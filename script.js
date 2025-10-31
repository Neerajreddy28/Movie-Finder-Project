// This event listener waits for the HTML page to be fully loaded
// before running any JavaScript.
document.addEventListener('DOMContentLoaded', () => {

    // --- STEP 1: ADD YOUR API KEY ---
    // Replace 'YOUR_ACTUAL_KEY_GOES_HERE' with the key you just got.
    const API_KEY = 'e856a21a6b77e8336ed0ba9d47651f26';

    
    // --- STEP 2: GET REFERENCES TO HTML ELEMENTS ---
    // We'll add these later. These are our "hooks" into the HTML.
    const genreContainer = document.getElementById('genre-container');
    const findButton = document.getElementById('find-button');
    const resultsContainer = document.getElementById('results-container');


    // --- STEP 3: FETCH MOVIE GENRES ---
    // We will write the function to fetch genres here.
// This is an "async" function, which just means it can "wait" for the API.
async function fetchGenres() {
    console.log("Fetching genres...");
    // This is the specific URL (or "endpoint") to get the genre list
    const genreURL = `https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}`;
    
    // The "try...catch" block is for error handling.
    try {
        // "fetch" is the command to get data from a URL.
        // "await" tells the code to "pause" here until the data comes back.
        const response = await fetch(genreURL);

        // Check if the request was successful (e.g., not a 404 or 500 error)
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        // Get the JSON (JavaScript Object Notation) data from the response
        const data = await response.json();
        
        // Let's see what we got!
        //console.log("--- Genres Received ---");
       //console.log(data); // This will show the full object
        //console.log(data.genres); // This will show just the array of genres
        // --- Success! ---
        // We got the data. Now, let's send just the array of genres
        // to our new function that builds the HTML.
        displayGenres(data.genres);

    } catch (error) {
        // If anything went wrong (like the API key is wrong), log it.
        console.error("Error fetching genres:", error);
    }
}

// --- We need to CALL the function to make it run! ---
// Add this line right after the function you just pasted.
fetchGenres();
// --- Add event listener to the button ---
findButton.addEventListener('click', fetchMovies);
// This function takes the list of genres and builds HTML checkboxes
function displayGenres(genresList) {
    console.log("Displaying genres...");
    
    // Clear any old content (just in case)
    genreContainer.innerHTML = "";

    // Loop through each genre in the list
    genresList.forEach(genre => {
        // 1. Create a new <input> element (the checkbox)
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        
        // We use the genre.id as the "value"
        // This is what we'll send back to the API later
        checkbox.value = genre.id; 
        checkbox.id = `genre-${genre.id}`; // e.g., "genre-28"
        
        // 2. Create a new <label> element (the text)
        const label = document.createElement('label');
        label.htmlFor = `genre-${genre.id}`; // This links the label to the checkbox
        label.textContent = genre.name; // e.g., "Action"

        // 3. Put them in a little <div> wrapper to keep them together
        const genreWrapper = document.createElement('div');
        genreWrapper.appendChild(checkbox);
        genreWrapper.appendChild(label);

        // 4. Add the new wrapper to the page!
        genreContainer.appendChild(genreWrapper);
    });
}
    
    
    // --- STEP 4: FETCH MOVIES BASED ON FILTERS ---
    // We will write the function to get movies here.
async function fetchMovies() {
    console.log("Finding movies...");
    
    // 1. Find all checkbox <input> elements
    const allGenreCheckboxes = document.querySelectorAll('#genre-container input[type="checkbox"]');
    
    // 2. Filter down to only the ones that are "checked"
    const checkedGenres = Array.from(allGenreCheckboxes)
                                .filter(checkbox => checkbox.checked);

    // 3. Get the "value" (the genre ID) from each checked box
    const selectedGenreIds = checkedGenres.map(checkbox => checkbox.value);

    // 4. Join them with a comma (or a pipe | for "OR")
    // The TMDB API uses a comma to mean "AND"
    const genreIdString = selectedGenreIds.join(',');
    
    console.log("Selected Genre IDs:", genreIdString);

    // 5. Build the new API URL
    // We are using the "/discover/movie" endpoint
    const moviesURL = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${genreIdString}&sort_by=popularity.desc`;

    try {
        const response = await fetch(moviesURL);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        
        // 6. Send the results to our new display function
        displayMovies(data.results);

    } catch (error) {
        console.error("Error fetching movies:", error);
    }
}
    
    
    // --- STEP 5: DISPLAY MOVIES ---
    // We will write the function to show movies on the page here.
function displayMovies(movieList) {
    console.log("Displaying movies...");
    // Clear any old movies from the container
    resultsContainer.innerHTML = "";

    // The API gives us a "poster_path" but not the full URL
    // We need to add this base URL to it
    const imageBaseURL = 'https://image.tmdb.org/t/p/w200';

    movieList.forEach(movie => {
        // 1. Create a "card" <div> for the movie
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card'; // We can style this later

        // 2. Create an <img> for the poster
        const poster = document.createElement('img');
        poster.src = `${imageBaseURL}${movie.poster_path}`;
        poster.alt = movie.title;

        // 3. Create an <h4> for the title
        const title = document.createElement('h4');
        title.textContent = movie.title;

        // 4. Put the poster and title inside the card
        movieCard.appendChild(poster);
        movieCard.appendChild(title);

        // 5. Add the finished card to the results container
        resultsContainer.appendChild(movieCard);
    });
}

    console.log("Page loaded and script is running!");
    console.log("My API key is (don't share this):", API_KEY);

});