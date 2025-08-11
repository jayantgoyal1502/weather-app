document.addEventListener('DOMContentLoaded', function(){

    const cityInput = document.getElementById('city-input');
    const getWeatherButton = document.getElementById('get-weather-btn');
    const weatherInfo = document.getElementById('weather-info');
    const cityName = document.getElementById('city-name');
    const temperature = document.getElementById('temperature');
    const description = document.getElementById('description');
    const errMsg = document.getElementById('err-msg');

    getWeatherButton.addEventListener('click',async ()=>{
        const city = cityInput.value.trim();
        if(city === '') return;

        try {
            const weatherData = await fetchWeatherData(city)
            displayWeatherData(weatherData);
        } catch (error) {
            showError();
        }
    })

    async function fetchWeatherData(cityName){
        const url = `/weather?city=${encodeURIComponent(cityName)}`;
        const response = await fetch(url);
        console.log(typeof response);
        console.log("RESPONSE", response);
        if(!response.ok){
            throw new Error('City not found');
        }

        const data = await response.json();
        return data;
    }

    function displayWeatherData(data){
        const {name , main, weather} = data;
        cityName.textContent = name;
        temperature.textContent = `Temperature: ${main.temp}`;
        description.textContent = `Description: ${weather[0].description}`;

        weatherInfo.classList.remove('hidden');
        errMsg.classList.add('hidden');
    }

    function showError(){
        weatherInfo.classList.add('hidden');
        errMsg.classList.remove('hidden');
    }
})