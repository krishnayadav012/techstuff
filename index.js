const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = 5000;

app.get("/pokemon", async (req, res) => {
  try {
    const response = await axios.get("https://pokeapi.co/api/v2/pokemon?limit=50");
    res.json(response.data.results);
  } catch (err) {
    res.status(500).send("Error fetching Pokémon");
  }
});

app.get("/pokemon/:name", async (req, res) => {
  try {
    const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${req.params.name}`);
    res.json(response.data);
  } catch (err) {
    res.status(500).send("Error fetching details");
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
