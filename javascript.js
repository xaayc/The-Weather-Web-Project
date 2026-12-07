const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");
const weatherDisplay = document.querySelector(".weather");
const error = document.querySelector(".error");

const apiKey = ""; //in this field u will go to openweathermap.org and search 'weather api by country/city name' after u get ur api u can paste it in the quotation mark above on the apiKey
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

async function checkWeather(city) {
  const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
  if (response.status == 404) {
    error.style.display = "block";
    weatherDisplay.style.display = "none";
  }

  let data = await response.json();

  console.log(data);

  document.querySelector(".city").innerHTML = data.name;
  document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
  document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
  document.querySelector(".wind").innerHTML = data.wind.speed + " Km/hr";

  if (data.weather[0].main === "Clouds") {
    weatherIcon.src = "images/Clouds.svg";
  } else if (data.weather[0].main === "Rain") {
    weatherIcon.src = "images/Rain.svg";
  } else if (data.weather[0].main === "Clear") {
    weatherIcon.src = "images/Clear.svg";
  } else if (data.weather[0].main === "Drizzle") {
    weatherIcon.src = "images/Drizzle.svg";
  } else if (data.weather[0].main === "Mist") {
    weatherIcon.src = "images/Mist.svg";
  }
}

searchBtn.addEventListener("click", function () {
  checkWeather(searchBox.value);
  error.style.display = "none";
  weatherDisplay.style.display = "block";
});
searchBox.addEventListener("keydown", function (enter) {
  if (enter.key === "Enter") {
    checkWeather(searchBox.value);
    error.style.display = "none";
    weatherDisplay.style.display = "block";
  }
});
