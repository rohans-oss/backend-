const fs = require('fs').promises;
const EventEmitter = require('events');

const weatherEmitter = new EventEmitter();

async function fetchWeatherData() {
  try {
    console.log("Fetching weather data...");
    await new Promise(resolve => setTimeout(resolve, 2000)); // simulate delay

    const data = await fs.readFile('weather.json', 'utf8');
    const weatherList = JSON.parse(data);

    weatherEmitter.emit('dataFetched', weatherList);
  } catch (err) {
    console.error("Error reading file:", err.message);
  }
}

weatherEmitter.on('dataFetched', (weatherList) => {
  console.log("\n Weather Report ");
  console.log("-----------------------");
  weatherList.forEach((w, i) => {
    console.log(`${i + 1}. City: ${w.city}`);
    console.log(`   Temperature: ${w.temperature}°C`);
    console.log(`   Condition: ${w.condition}`);
    console.log(`   Humidity: ${w.humidity}%`);
    console.log("-----------------------");
  });
});
fetchWeatherData();
