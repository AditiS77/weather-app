/* ================== API KEY ================== */
const apiKey = "93992a5ae96d2aa7c568b8878a74ed17"; //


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

const resultBox = document.querySelector(".return");
const infoMessage = document.querySelector(".message");
const errorMessage = document.querySelector(".error-message");

const cityNameEl = document.querySelector(".city-name");
const tempEl = document.querySelector(".weather-temp");
const windEl = document.querySelector(".wind");
const pressureEl = document.querySelector(".pressure");
const humidityEl = document.querySelector(".humidity");
const sunriseEl = document.querySelector(".sunrise");
const sunsetEl = document.querySelector(".sunset");

const weatherImg = document.querySelector(".weather-img");


/**************** SEARCH FUNCTION ****************/
async function searchCity(city) {
  if (!city) return;

  try {
    // loading state
    resultBox.style.display = "none";
    errorMessage.style.display = "none";
    infoMessage.style.display = "block";
    infoMessage.innerText = "Loading...";

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
    );

    if (!res.ok) {
      throw new Error("City not found");
    }

    const data = await res.json();

    updateUI(data);

  } catch (err) {
    console.error(err);

    resultBox.style.display = "none";
    infoMessage.style.display = "none";
    errorMessage.style.display = "block";
  }
}


/**************** UPDATE UI ****************/
function updateUI(data) {
  const condition = data.weather[0].main;

  cityNameEl.innerText = data.name;
  tempEl.innerText = Math.floor(data.main.temp) + "°";

  windEl.innerText = Math.floor(data.wind.speed) + " m/s";
  pressureEl.innerText = data.main.pressure + " hPa";
  humidityEl.innerText = data.main.humidity + "%";

  sunriseEl.innerText = new Date(
    data.sys.sunrise * 1000
  ).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  sunsetEl.innerText = new Date(
    data.sys.sunset * 1000
  ).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  weatherImg.src = getWeatherIcon(condition);

  // show result
  resultBox.style.display = "block";
  infoMessage.style.display = "none";
  errorMessage.style.display = "none";
}


/**************** ENTER KEY EVENT ****************/
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const city = searchInput.value.trim();
    searchCity(city);
  }
});