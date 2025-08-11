document.addEventListener('DOMContentLoaded', () => {
  const cityInput = document.getElementById('city-input');
  const getWeatherBtn = document.getElementById('get-weather-btn');
  const weatherInfoContainer = document.getElementById('weather-info-container');
  const loader = document.getElementById('loader');
  const errorMessage = document.getElementById('error-message');

  // Weather -> body class mapping
  const mapToClass = (main) => {
    const key = main.toLowerCase();
    if (key === 'clear') return 'clear';
    if (key === 'clouds') return 'clouds';
    if (key === 'rain') return 'rain';
    if (key === 'drizzle') return 'drizzle';
    if (key === 'thunderstorm') return 'thunderstorm';
    if (key === 'snow') return 'snow';
    if (key === 'mist' || key === 'haze' || key === 'fog' || key === 'smoke') return 'mist';
    return 'clear';
  };

  getWeatherBtn.addEventListener('click', fetchWeather);
  cityInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') fetchWeather(); });

  function fetchWeather() {
    const city = cityInput.value.trim();
    if (!city) { showError('Please enter a city name.'); return; }

    const apiKey = '23823730bb9bcbf8673bb88e344c7195'; // Replace with your key if needed
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    showLoader(true); hideError(); weatherInfoContainer.innerHTML = '';

    fetch(apiUrl)
      .then(resp => {
        if (!resp.ok) throw new Error('City not found or API error.');
        return resp.json();
      })
      .then(data => {
        applyBackground(data);
        displayWeather(data);
      })
      .catch(err => showError(err.message))
      .finally(() => showLoader(false));
  }

  function applyBackground(data) {
    const main = (data.weather && data.weather[0] && data.weather[0].main) ? data.weather[0].main : 'Clear';
    const cls = mapToClass(main);

    // Remove any known classes first
    document.body.classList.remove('clear','sunny','clouds','rain','drizzle','thunderstorm','snow','mist','fog');
    document.body.classList.add(cls);
  }

  function displayWeather(data) {
    const { name, sys, main, weather } = data;
    const location = `${name}, ${sys.country}`;
    const temperature = `${(main.temp).toFixed(1)} °C`;
    const condition = weather[0].description || weather[0].main;
    const iconCode = weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    const html = `
      <img src="${iconUrl}" alt="${condition}">
      <div class="weather-detail"><strong>${location}</strong></div>
      <div class="weather-temp">🌡 ${temperature}</div>
      <div class="weather-detail">☁ ${capitalize(condition)}</div>
    `;
    weatherInfoContainer.innerHTML = html;
  }

  function showLoader(show) { loader.style.display = show ? 'block' : 'none'; }
  function showError(msg) { errorMessage.textContent = msg; errorMessage.style.display = 'block'; weatherInfoContainer.innerHTML = ''; }
  function hideError() { errorMessage.textContent = ''; errorMessage.style.display = 'none'; }
  function capitalize(s){ return s.charAt(0).toUpperCase()+s.slice(1); }
});