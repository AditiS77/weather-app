/* ================== API KEY ================== */
const apiKey = "93992a5ae96d2aa7c568b8878a74ed17"; 


/**************** ICON HANDLER ****************/
function getWeatherIcon(condition) {
  const c = condition.toLowerCase();

  if (c.includes("rain")) return "img/rain.png";
  if (c.includes("clear")) return "img/sun.png";
  if (c.includes("snow")) return "img/snow.png";
  if (c.includes("cloud")) return "img/cloud.png";
  if (c.includes("mist") || c.includes("fog")) return "img/mist.png";
  if (c.includes("haze")) return "img/haze.png";
  if (c.includes("thunderstorm")) return "img/thunderstorm.png";

  return "img/sun.png";
}


/**************** DOM ELEMENTS ****************/
const cityNameEl = document.getElementById("city-name");
const tempEl = document.getElementById("metric");
const weatherMainEl = document.getElementById("weather-main");
const weatherMainTodayEl = document.getElementById("weather-main-today");
const humidityEl = document.getElementById("humidity");
const feelsEl = document.getElementById("feels-like");

const mainImg = document.querySelector(".weather-icon");
const todayImg = document.querySelector(".weather-icons");

const tempMinEl = document.getElementById("temp-min-today");
const tempMaxEl = document.getElementById("temp-max-today");

const forecastContainer = document.getElementById("future-forecast-box");


/**************** LOADING STATE ****************/
function setLoading() {
  cityNameEl.innerText = "Loading...";
  tempEl.innerText = "--°";
  weatherMainEl.innerText = "";
  weatherMainTodayEl.innerText = "";
}


/**************** GEO LOCATION ****************/
navigator.geolocation.getCurrentPosition(
  async (position) => {
    try {
      setLoading();

      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      // STEP 1: Get city name
      const geoRes = await fetch(
        `https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${apiKey}`
      );

      const geoData = await geoRes.json();

      if (!geoData || geoData.length === 0) {
        throw new Error("Location not found");
      }

      const city = geoData[0].name;

      // STEP 2: Get forecast data (also includes current)
      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`
      );

      const data = await weatherRes.json();

      if (data.cod !== "200") {
        throw new Error("Weather data error");
      }

      updateUI(data);

    } catch (err) {
      console.error(err);
      cityNameEl.innerText = "Error loading weather";
    }
  },
  () => {
    cityNameEl.innerText = "Location permission denied";
  }
);


/**************** UPDATE UI ****************/
function updateUI(data) {
  const current = data.list[0];
  const condition = current.weather[0].main;

  // TEXT DATA
  cityNameEl.innerText = data.city.name;
  tempEl.innerText = Math.floor(current.main.temp) + "°";

  weatherMainEl.innerText = current.weather[0].description;
  weatherMainTodayEl.innerText = current.weather[0].description;

  humidityEl.innerText = current.main.humidity;
  feelsEl.innerText = Math.floor(current.main.feels_like);

  tempMinEl.innerText = Math.floor(current.main.temp_min) + "°";
  tempMaxEl.innerText = Math.floor(current.main.temp_max) + "°";

  // ICONS
  const icon = getWeatherIcon(condition);
  mainImg.src = icon;
  todayImg.src = icon;

  // FORECAST
  renderForecast(data);
}


/**************** FORECAST ****************/
function renderForecast(data) {
  const dailyMap = {};

  data.list.forEach((item) => {
    const date = item.dt_txt.split(" ")[0];

    // keep first occurrence of each day
    if (!dailyMap[date]) {
      dailyMap[date] = item;
    }
  });

  const dailyArray = Object.values(dailyMap).slice(1, 7);

  let html = "";

  dailyArray.forEach((item) => {
    const day = new Date(item.dt_txt).toLocaleDateString("en-US", {
      weekday: "short",
    });

    html += `
      <div class="weather-forecast-box">
        <div class="day-weather">${day}</div>

        <div class="weather-icon-forecast">
          <img src="${getWeatherIcon(item.weather[0].main)}" />
        </div>

        <div class="temp-weather">
          ${Math.floor(item.main.temp)}°
        </div>

        <div class="weather-main-forecast">
          ${item.weather[0].description}
        </div>
      </div>
    `;
  });

  forecastContainer.innerHTML = html;
}