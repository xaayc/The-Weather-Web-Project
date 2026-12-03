const apiKey = "889e47f09ef6a33c5dbf9f95869052f7";
const apiUrl =
  "https://history.openweathermap.org/data/2.5/aggregated/year?&unit=metri&q=banglore";

async function checkWeather(params) {
  const response = await fetch(apiUrl + `&appid=${apiKey}`);
  let data = await response.json();

  console.log(data);
}
checkWeather();
