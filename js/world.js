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
const searchInput = document.querySelector(".searchinput");
const cityBox = document.querySelector(".city-box");

const normalMessage = document.querySelector(".normal-message");
const errorMessage = document.querySelector(".error-message");
const addedMessage = document.querySelector(".added-message");

const addSection = document.querySelector(".add-section");
const toggleBtn = document.querySelector(".button");
const toggleIcon = document.querySelector(".btn-icon");

const dateEl = document.querySelector(".date");


/**************** DATE ****************/
const today = new Date();
dateEl.innerText = today.toLocaleDateString("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
});


/**************** TOGGLE ADD BOX ****************/
toggleBtn.addEventListener("click", () => {
  if (addSection.style.top === "100px") {
    addSection.style.top = "-400px";
    toggleIcon.className = "fa-solid fa-circle-plus btn-icon";
  } else {
    addSection.style.top = "100px";
    toggleIcon.className = "fa-solid fa-circle-xmark btn-icon";
  }
});


/**************** FETCH WEATHER ****************/
async function fetchCityWeather(cityName) {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${apiKey}`
    );

    if (!res.ok) throw new Error("City not found");

    const data = await res.json();
    return data;

  } catch (err) {
    console.error(err);
    return null;
  }
}


/**************** CREATE CARD ****************/
function createWeatherCard(data) {
  const condition = data.weather[0].main;

  const card = document.createElement("div");
  card.className = "weather-box";

  card.innerHTML = `
    <div class="name">
      <div class="city-name">${data.name}</div>
      <div class="weather-temp">${Math.floor(data.main.temp)}°</div>
    </div>

    <div class="weather-icon">
      <img src="${getWeatherIcon(condition)}" />
    </div>
  `;

  return card;
}


/**************** ADD CITY ****************/
async function addCity(cityName) {
  if (!cityName) return;

  normalMessage.style.display = "none";
  errorMessage.style.display = "none";
  addedMessage.style.display = "none";

  const data = await fetchCityWeather(cityName);

  if (!data) {
    errorMessage.style.display = "block";
    return;
  }

  const card = createWeatherCard(data);
  cityBox.prepend(card);

  addedMessage.style.display = "block";
}


/**************** ENTER KEY ****************/
searchInput.addEventListener("keydown", async (e) => {
  if (e.key === "Enter") {
    const city = searchInput.value.trim();
    addCity(city);
    searchInput.value = "";
  }
});


/**************** DEFAULT CITIES ****************/
const defaultCities = ["London", "Paris", "New York", "Mumbai", "Tokyo"];

defaultCities.forEach(async (city) => {
  const data = await fetchCityWeather(city);
  if (data) {
    const card = createWeatherCard(data);
    cityBox.appendChild(card);
  }
});