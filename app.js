const API_KEY = "2147634478975e88855e221cc98703c4";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherCard = document.getElementById("weatherCard");
const errorMsg = document.getElementById("errorMsg");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) fetchWeather(city);
});

// Also search when pressing Enter
cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const city = cityInput.value.trim();
    if (city) fetchWeather(city);
  }
});

async function fetchWeather(city) {
  try {
    const response = await fetch(
      `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`
    );

    if (!response.ok) throw new Error("City not found");

    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    weatherCard.classList.add("hidden");
    errorMsg.classList.remove("hidden");
  }
}

function displayWeather(data) {
  errorMsg.classList.add("hidden");
  weatherCard.classList.remove("hidden");

  document.getElementById("cityName").textContent =
    `${data.name}, ${data.sys.country}`;
  document.getElementById("description").textContent =
    data.weather[0].description;
  document.getElementById("temp").textContent =
    `🌡 ${Math.round(data.main.temp)}°C`;
  document.getElementById("humidity").textContent =
    `💧 Humidity: ${data.main.humidity}%`;
  document.getElementById("wind").textContent =
    `💨 Wind: ${data.wind.speed} m/s`;
  document.getElementById("weatherIcon").src =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
}