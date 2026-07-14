// =======================
// TMDb API Key
// =======================
const API_KEY = "81ef89eec942c45b38d0c9d41aea1168";

const BASE_URL = "https://api.themoviedb.org/3/search/movie";
const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

// Elements
const movieContainer = document.getElementById("movie-container");
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const loading = document.getElementById("loading");

const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");
const pageNumber = document.getElementById("page-number");

// Variables
let currentPage = 1;
let currentQuery = "Avengers";

// =======================
// Fetch Movies
// =======================
async function fetchMovies(query, page = 1) {

    loading.style.display = "block";
    movieContainer.innerHTML = "";

    try {

        const response = await fetch(
            `${BASE_URL}?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=${page}`
        );

        const data = await response.json();

        loading.style.display = "none";

        if (!data.results || data.results.length === 0) {

            movieContainer.innerHTML = `
            <div class="no-result">
                No Movies Found
            </div>
            `;

            return;
        }

        displayMovies(data.results);

        pageNumber.textContent = page;

    } catch (error) {

        loading.style.display = "none";

        movieContainer.innerHTML = `
        <div class="no-result">
            Error Loading Movies
        </div>
        `;

        console.log(error);
    }

}

// =======================
// Display Movies
// =======================
function displayMovies(movies) {

    movieContainer.innerHTML = "";

    movies.forEach(movie => {

        const poster = movie.poster_path
            ? IMAGE_URL + movie.poster_path
            : "https://via.placeholder.com/500x750?text=No+Image";

        const overview = movie.overview
            ? movie.overview.substring(0, 120) + "..."
            : "No description available.";

        const card = document.createElement("div");

        card.classList.add("movie-card");

        card.innerHTML = `

            <img src="${poster}" alt="${movie.title}">

            <div class="movie-info">

                <h2>${movie.title}</h2>

                <p><strong>Release:</strong> ${movie.release_date || "N/A"}</p>

                <p class="rating">
                    ⭐ ${movie.vote_average}
                </p>

                <p>${overview}</p>

            </div>

        `;

        movieContainer.appendChild(card);

    });

}

// =======================
// Search Button
// =======================
searchBtn.addEventListener("click", () => {

    const text = searchInput.value.trim();

    if (text === "") {

        alert("Please enter a movie name.");

        return;

    }

    currentQuery = text;
    currentPage = 1;

    fetchMovies(currentQuery, currentPage);

});

// =======================
// Enter Key Search
// =======================
searchInput.addEventListener("keyup", (e) => {

    if (e.key === "Enter") {

        searchBtn.click();

    }

});

// =======================
// Next Page
// =======================
nextBtn.addEventListener("click", () => {

    currentPage++;

    fetchMovies(currentQuery, currentPage);

});

// =======================
// Previous Page
// =======================
prevBtn.addEventListener("click", () => {

    if (currentPage > 1) {

        currentPage--;

        fetchMovies(currentQuery, currentPage);

    }

});

// =======================
// Default Movies
// =======================
fetchMovies(currentQuery, currentPage);