const express = require("express");
const app = express();

app.use(express.json());

// In-memory data store
let cities = [];
let nextId = 1;

/**
 * GET all cities
 */
app.get("/cities", (req, res) => {
  res.json(cities);
});

/**
 * GET city by ID
 */
app.get("/cities/:id", (req, res) => {
  const city = cities.find(c => c.id === parseInt(req.params.id));
  if (!city) {
    return res.status(404).json({ message: "City not found" });
  }
  res.json(city);
});

/**
 * CREATE a city
 */
app.post("/cities", (req, res) => {
  const { name, country, population } = req.body;

  if (!name || !country) {
    return res.status(400).json({ message: "Name and country are required" });
  }

  const city = {
    id: nextId++,
    name,
    country,
    population: population || 0
  };

  cities.push(city);
  res.status(201).json(city);
});

/**
 * UPDATE a city
 */
app.put("/cities/:id", (req, res) => {
  const city = cities.find(c => c.id === parseInt(req.params.id));
  if (!city) {
    return res.status(404).json({ message: "City not found" });
  }

  const { name, country, population } = req.body;

  if (name !== undefined) city.name = name;
  if (country !== undefined) city.country = country;
  if (population !== undefined) city.population = population;

  res.json(city);
});

/**
 * DELETE a city
 */
app.delete("/cities/:id", (req, res) => {
  const index = cities.findIndex(c => c.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "City not found" });
  }

  cities.splice(index, 1);
  res.status(204).send();
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`City API running on http://localhost:${PORT}`);
});