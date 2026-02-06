const apiKey = 'ba2d67bd4aa4df093024345b98fbf8ed';// Fetch weather data from API
const apiUrl = 'https://api.openweathermap.org/data/2.5/weather?units=metric&q=';

async function getWeather() {
    const city = document.getElementById('cityInput').value;

    if (city === '') {
        alert("Please enter a city name!");
        return;
    }

    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        
        if (response.status == 404) 
            {

            alert("City not found!");
            return;
        }
        const data = await response.json();

        document.getElementById('city').innerText = data.name;
        document.getElementById('temp').innerText = Math.round(data.main.temp) + "°C";
        document.getElementById('humidity').innerText = data.main.humidity + "%";
        document.getElementById('condition').innerText = data.weather[0].main;

    } catch (error) {
        console.error("Error fetching weather data:", error);
    }
}