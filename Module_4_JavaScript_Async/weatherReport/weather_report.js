function showweatherDetails(event) {
  event.preventDefault();
  const city = document.getElementById("city").value;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.OPENWEATHERMAP_API_KEY}`;
  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      const weatherInfo = document.getElementById("weatherInfo");
      weatherInfo.innerHTML = `
        <h2>City:${data.name}</h2>
        <p>Temperature: ${data.main.temp}°C</p>
        <p>Weather: ${data.weather[0].description}</p>
      `;
      console.log(data);
    })
    .catch((error) => {
      const weatherInfo = document.getElementById("weatherInfo");
      weatherInfo.innerHTML = `<p>Error: City not found</p>`;
      console.error("Error:", error);
    });
}
const form = document.getElementById("weatherForm");
form.addEventListener("submit", showweatherDetails);
