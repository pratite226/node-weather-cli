#!/usr/bin/env node

const https = require('https');

// Get city name from command line arguments
const city = process.argv[2];

if (!city) {
console.error('Usage: node index.js <city>');
console.error('Example: node index.js London');
process.exit(1);
}

// Fetch weather data from wttr.in API
function fetchWeather(cityName) {
const url = `https://wttr.in/${encodeURIComponent(cityName)}?format=j1`;

https.get(url, (res) => {
    let data = '';

    res.on('data', (chunk) => {
    data += chunk;
    });

    res.on('end', () => {
    try {
        const weatherData = JSON.parse(data);
        const currentCondition = weatherData.current_condition[0];
        const location = weatherData.nearest_area[0];

        console.log('\n========== WEATHER INFORMATION ==========');
        console.log(`Location: ${location.areaName[0].value}, ${location.country[0].value}`);
        console.log(`Temperature: ${currentCondition.temp_C}°C (${currentCondition.temp_F}°F)`);
        console.log(`Condition: ${currentCondition.weatherDesc[0].value}`);
        console.log(`Humidity: ${currentCondition.humidity}%`);
        console.log(`Wind Speed: ${currentCondition.windspeedKmph} km/h`);
        console.log(`Feels Like: ${currentCondition.FeelsLikeC}°C`);
        console.log('=========================================\n');
    } catch (error) {
        console.error('Error parsing weather data:', error.message);
        process.exit(1);
    }
    });
}).on('error', (error) => {
    console.error('Error fetching weather data:', error.message);
    process.exit(1);
});
}

fetchWeather(city);
