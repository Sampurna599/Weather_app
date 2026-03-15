const express = require("express");
const fetch = require("node-fetch");

const app = express();

const API_KEY = "56e54fffa05459440130719f72441f3f";

app.use(express.static("public"));

app.get("/weather", async (req, res) => {

const city = req.query.city;

const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

try {

const response = await fetch(url);
const data = await response.json();

res.json(data);

} catch (error) {

res.json({error:"Failed to fetch weather"});

}

});

app.listen(3000, () => {
console.log("Server running on http://localhost:3000");
});