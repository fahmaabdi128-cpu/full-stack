
// 1. CACHE DOM ELEMENTS


const weatherCard = document.getElementById('weather-card');
const quoteCard = document.getElementById('quote-card');
const dogCard = document.getElementById('dog-card');

const weatherLoading = weatherCard.querySelector('.loading');
const weatherData = weatherCard.querySelector('.data');

const quoteLoading = quoteCard.querySelector('.loading');
const quoteData = quoteCard.querySelector('.data');

const dogLoading = dogCard.querySelector('.loading');
const dogData = dogCard.querySelector('.data');

const refreshBtn = document.getElementById('refresh-btn');
const nextQuoteBtn = document.getElementById('next-quote');
const themeToggle = document.getElementById('theme-toggle');

// 2. HELPER FUNCTIONS


function showError(loadingEl, dataEl, message) {
  loadingEl.style.display = 'none';
  dataEl.style.display = 'block';
  dataEl.innerHTML = `<p class="error">❌ ${message}</p>`;
}

function resetCard(loadingEl, dataEl, loadingText) {
  loadingEl.style.display = 'block';
  loadingEl.textContent = loadingText;
  dataEl.style.display = 'none';
  dataEl.innerHTML = '';
}

// 3. FETCH FUNCTIONS

async function fetchWeather() {
  const API_KEY = "https://api.openweathermap.org/data/2.5/weather?q=Nairobi&appid=YOUR_API_KEY&units=metric"
  const url = `https://api.openweathermap.org/data/2.5/weather?q=Nairobi&units=metric&appid=${API_KEY}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Weather API Error: ${res.status}`);

  const json = await res.json();

  return {
    temp: json.main.temp,
    desc: json.weather[0].description,
    city: json.name
  };
}

async function fetchQuote() {
  const url = 'https://zenquotes.io/api/random';

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Quote API Error: ${res.status}`);

  const [quoteObj] = await res.json();

  return {
    text: quoteObj.q,
    author: quoteObj.a
  };
}

async function fetchDog() {
  const url = 'https://dog.ceo/api/breeds/image/random';

  const res = await fetch(url);
  if (!res.ok) throw new Error(`Dog API Error: ${res.status}`);

  const json = await res.json();

  return {
    image: json.message
  };
}


// 4. RENDER FUNCTION

function renderWeather(weather) {
  weatherLoading.style.display = 'none';
  weatherData.style.display = 'block';
  weatherData.innerHTML = `
    <p><strong>${weather.city}</strong></p>
    <p>${weather.temp}°C</p>
    <p style="text-transform:capitalize">${weather.desc}</p>
  `;
}

function renderQuote(quote) {
  quoteLoading.style.display = 'none';
  quoteData.style.display = 'block';
  quoteData.innerHTML = `
    <blockquote>"${quote.text}"</blockquote>
    <p style="text-align:right;">— ${quote.author}</p>
  `;
}

function renderDog(dog) {
  dogLoading.style.display = 'none';
  dogData.style.display = 'block';
  dogData.innerHTML = `
    <img src="${dog.image}" style="width:100%; border-radius:8px;" />
  `;
}

// 5. INIT DASHBOARD

async function initDashboard() {
  try {
    const [weather, quote, dog] = await Promise.all([
      fetchWeather().catch(err => ({ error: err.message })),
      fetchQuote().catch(err => ({ error: err.message })),
      fetchDog().catch(err => ({ error: err.message }))
    ]);

    if (weather.error) {
      showError(weatherLoading, weatherData, weather.error);
    } else {
      renderWeather(weather);
    }

    if (quote.error) {
      showError(quoteLoading, quoteData, quote.error);
    } else {
      renderQuote(quote);
    }

    if (dog.error) {
      showError(dogLoading, dogData, dog.error);
    } else {
      renderDog(dog);
    }

  } catch (err) {
    console.error("Fatal dashboard crash:", err);
  }
}

// 6. EVENTS

// Refresh All
refreshBtn.addEventListener('click', () => {
  resetCard(weatherLoading, weatherData, "Loading weather...");
  resetCard(quoteLoading, quoteData, "Loading quote...");
  resetCard(dogLoading, dogData, "Loading dog...");
  initDashboard();
});

// Next Quote only
nextQuoteBtn.addEventListener('click', async () => {
  resetCard(quoteLoading, quoteData, "Loading quote...");

  try {
    const quote = await fetchQuote();
    renderQuote(quote);
  } catch (err) {
    showError(quoteLoading, quoteData, err.message);
  }
});

// Theme Toggle
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');

  if (document.body.classList.contains('dark')) {
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.setItem('theme', 'light');
  }
});

// 7. LOAD PAGE

document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
  }

  initDashboard();
});