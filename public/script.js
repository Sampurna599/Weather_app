let map;

async function getWeather(){

const city = document.getElementById("city").value;

const response = await fetch(`/weather?city=${city}`);

const data = await response.json();

console.log("Weather data:", data);

if(data.main){

document.getElementById("weather").innerHTML = `
City: ${data.name} <br>
Temperature: ${data.main.temp} °C <br>
Feels Like: ${data.main.feels_like} °C <br>
Weather: ${data.weather[0].description} <br>
Wind Speed: ${data.wind.speed} m/s <br>
Cloud Coverage: ${data.clouds.all} %
`;

const lat = data.coord.lat;
const lon = data.coord.lon;

showMap(lat, lon);

}

}

function showMap(lat, lon){

const API_KEY = "YOUR_API_KEY";

if(map){
map.remove();
}

map = L.map("map").setView([lat, lon], 10);

/* Base Map */

L.tileLayer(
"https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
{
attribution:"© OpenStreetMap"
}).addTo(map);

/* Marker */

L.marker([lat, lon])
.addTo(map)
.bindPopup("Weather Location")
.openPopup();

/* Weather Layers */

const windLayer = L.tileLayer(
`https://tile.openweathermap.org/map/wind_new/{z}/{x}/{y}.png?appid=${API_KEY}`,
{opacity:0.8}
);

const cloudLayer = L.tileLayer(
`https://tile.openweathermap.org/map/clouds_new/{z}/{x}/{y}.png?appid=${API_KEY}`,
{opacity:0.8}
);

const rainLayer = L.tileLayer(
`https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=${API_KEY}`,
{opacity:0.8}
);

const tempLayer = L.tileLayer(
`https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=${API_KEY}`,
{opacity:0.8}
);

/* Show wind by default */

windLayer.addTo(map);

/* Layer Control */

const overlays = {
"Wind 💨": windLayer,
"Clouds ☁": cloudLayer,
"Rain 🌧": rainLayer,
"Temperature 🌡": tempLayer
};

L.control.layers(null, overlays).addTo(map);

}