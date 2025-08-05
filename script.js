const apiKey = 'd21fffb102e2f6e6723ec88239e24220';

function displayWeather(data) {
  document.getElementById('location').textContent = `${data.name}, ${data.sys.country}`;
  const weatherDesc = data.weather[0].description.toLowerCase();
  document.getElementById('description').textContent = weatherDesc;
  document.getElementById('temperature').textContent = (data.main.temp - 273.15).toFixed(1);
  document.getElementById('humidity').textContent = data.main.humidity;
  document.getElementById('wind').textContent = data.wind.speed;

  document.getElementById('weatherInfo').classList.remove('hidden');
}

function getWeatherByCity() {
  const city = document.getElementById('cityInput').value.trim();
  if (!city) {
    alert('Please enter a city name.');
    return;
  }

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`)
    .then(response => {
      if (!response.ok) throw new Error('City not found');
      return response.json();
    })
    .then(data => displayWeather(data))
    .catch(error => alert("Error: " + error.message));
}

function getWeatherByLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      const { latitude, longitude } = position.coords;

      fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}`)
        .then(response => {
          if (!response.ok) throw new Error('Location fetch failed');
          return response.json();
        })
        .then(data => displayWeather(data))
        .catch(error => alert("Error: " + error.message));
    }, () => {
      alert('Location access denied.');
    });
  } else {
    alert('Geolocation not supported by this browser.');
  }
}
