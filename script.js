// =======================
// DashConnect Project JS
// =======================

// ===== CONFIG =====
// Replace with your TMDB API key
const TMDB_API_KEY = 'YOUR_TMDB_API_KEY_HERE';

// Utility function: show loading spinner inside a div
function showLoading(divId) {
    const div = document.getElementById(divId);
    div.innerHTML = 'Loading... ⏳';
}

// Utility function: show error message inside a div
function showError(divId, message) {
    const div = document.getElementById(divId);
    div.innerHTML = `❌ ${message}`;
}

// =======================
// 1️⃣ Dog API
// =======================
async function getDogImage() {
    const output = 'dog-output';
    showLoading(output);

    try {
        const res = await fetch('https://dog.ceo/api/breeds/image/random');
        if (!res.ok) throw new Error('Network response not ok');

        const data = await res.json();
        document.getElementById(output).innerHTML = `<img src="${data.message}" alt="Random Dog">`;
    } catch (err) {
        showError(output, 'Failed to fetch dog image.');
        console.error(err);
    }
}

// =======================
// 2️⃣ Cat API
// =======================
async function getCatImage() {
    const output = 'cat-output';
    showLoading(output);

    try {
        const res = await fetch('https://api.thecatapi.com/v1/images/search');
        if (!res.ok) throw new Error('Network response not ok');

        const data = await res.json();
        document.getElementById(output).innerHTML = `<img src="${data[0].url}" alt="Random Cat">`;
    } catch (err) {
        showError(output, 'Failed to fetch cat image.');
        console.error(err);
    }
}

// =======================
// 3️⃣ Weather API
// =======================
async function getWeather() {
    const output = 'weather-output';
    showLoading(output);

    try {
        // Example: Montgomery, AL
        const lat = 32.3668;
        const lon = -86.3000;
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&temperature_unit=fahrenheit`);
        if (!res.ok) throw new Error('Network response not ok');

        const data = await res.json();
        const weather = data.current_weather;
        document.getElementById(output).innerHTML = `
            🌡️ Temp: ${weather.temperature}°F <br>
            💨 Wind: ${weather.windspeed} mph
        `;
    } catch (err) {
        showError(output, 'Failed to fetch weather.');
        console.error(err);
    }
}

// ===== CURRENCY API - USD to EUR =====
async function getExchangeRates() {
  const spinner = document.getElementById('currency-spinner');
  const output = document.getElementById('currency-output');

  // Show spinner and clear previous output
  spinner.classList.add('spinning');
  output.textContent = '';

  try {
    // Fetch latest rates from a reliable API
    const response = await fetch('https://open.er-api.com/v6/latest/USD');
    if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);

    const data = await response.json();

    // Extract EUR rate
    const eurRate = data.rates.EUR;

    // Display the rate
    output.innerHTML = `<p>1 USD = €${eurRate.toFixed(4)}</p>`;
  } catch (error) {
    console.error('Error fetching exchange rate:', error);
    output.textContent = 'Failed to fetch exchange rate. Please try again.';
  } finally {
    // Hide spinner
    spinner.classList.remove('spinning');
  }
}

// =======================
// 5️⃣ TMDB Movies API
// =======================
async function getMovies() {
    const output = document.getElementById('movies-output');
    output.innerHTML = 'Loading... 🔄';

    try {
        const response = await fetch(`https://api.themoviedb.org/3/trending/movie/day?api_key=374667f2e239ad1369542ee32e08fbd0`);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

        const data = await response.json();

        // Display top 5 movies
        output.innerHTML = data.results.slice(0,5).map(movie => `
            <div>
                <strong>${movie.title}</strong> - ⭐ ${movie.vote_average.toFixed(1)}
            </div>
        `).join('');

    } catch (error) {
        console.error('Error fetching movies:', error);
        output.innerHTML = '❌ Failed to fetch movies. Check API key or network.';
    }
}

// =======================
// 6️⃣ GitHub API
// =======================
async function getGitHubUser() {
    const username = document.getElementById('github-input').value.trim();
    const output = 'github-output';

    if (!username) {
        showError(output, 'Please enter a username.');
        return;
    }

    showLoading(output);

    try {
        const res = await fetch(`https://api.github.com/users/${username}`);
        if (!res.ok) throw new Error('User not found');

        const data = await res.json();
        document.getElementById(output).innerHTML = `
            <img src="${data.avatar_url}" alt="${data.login}" width="80"><br>
            <strong>${data.name || data.login}</strong><br>
            📚 Repos: ${data.public_repos} | 👥 Followers: ${data.followers}
        `;
    } catch (err) {
        showError(output, 'Failed to fetch GitHub user.');
        console.error(err);
    }
}

// =======================
// 7️⃣ Joke API
// =======================
async function getJoke() {
    const output = 'joke-output';
    showLoading(output);

    try {
        const res = await fetch('https://v2.jokeapi.dev/joke/Any?safe-mode');
        if (!res.ok) throw new Error('Network response not ok');

        const data = await res.json();
        const jokeText = data.type === 'single' ? data.joke : `${data.setup} - ${data.delivery}`;
        document.getElementById(output).innerHTML = jokeText;
    } catch (err) {
        showError(output, 'Failed to fetch joke.');
        console.error(err);
    }
}

// =======================
// 8️⃣ Public API (Your choice)
// =======================
async function getPublicApiInfo() {
    const output = 'publicapi-output';
    showLoading(output);

    try {
        const res = await fetch('https://api.adviceslip.com/advice');
        if (!res.ok) throw new Error('Network response not ok');

        const data = await res.json();
        document.getElementById(output).innerHTML = `"${data.slip.advice}"`;
    } catch (err) {
        showError(output, 'Failed to fetch advice.');
        console.error(err);
    }
}

function showLoading(divId) {
    const div = document.getElementById(divId);
    div.innerHTML = '<div class="loader"></div>';
}





