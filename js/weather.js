const apiKey = "a34c3b962549424e84d184804260212";

const weatherLocation = document.getElementById("weather-location");
const weatherIcon = document.getElementById("weather-icon");
const weatherTemp = document.getElementById("weather-temp");
const weatherCond = document.getElementById("weather-condition");
const weatherHum = document.getElementById("weather-humidity");
const weatherWind = document.getElementById("weather-wind");
const weatherPrecip = document.getElementById("weather-precip");
const weatherHours = document.getElementById("weather-hours");

async function getWeather(place) {
  try {
    const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${place}&aqi=no&lang=es&days=2`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("No se han podido obtener los datos");
    }
    const data = await response.json();
    console.log(data);

    weatherLocation.textContent = `${data.location.name}, ${data.location.country}`;
    weatherIcon.src = `https:${data.current.condition.icon}`;
    weatherTemp.textContent = `${Math.round(data.current.temp_c)}°C`;
    weatherCond.textContent = data.current.condition.text;
    weatherHum.textContent = `Humedad: ${data.current.humidity} %`;
    weatherWind.textContent = `Viento: ${data.current.wind_kph} km/h`;
    weatherPrecip.textContent = `Precipitaciones: ${data.current.precip_mm} mm`;

    const today = data.forecast.forecastday[0].hour;
    const tomorrow = data.forecast.forecastday[1].hour;
    const hours = today.concat(tomorrow);

    weatherHours.innerHTML = hours
      .filter((hour) => hour.time_epoch * 1000 > Date.now())
      .slice(0, 24)
      .map(
        (hour) =>
          `<li>
        <span>${hour.time.slice(11)}</span>
        <img src="https:${hour.condition.icon}" alt="Icono del tiempo" />
        <span>${Math.round(hour.temp_c)}°C</span>
      </li>`,
      )
      .join("");
  } catch (error) {
    console.log("Error al cargar el clima:", error);
  }
}

function success(position) {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;
  getWeather(`${lat},${lon}`);
}

function failure(error) {
  console.log("Sin ubicación:", error.message);
  getWeather("Barcelona");
}

navigator.geolocation.getCurrentPosition(success, failure);
