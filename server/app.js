require("dotenv").config();

const express = require("express");
const morgan = require("morgan");
const axios = require("axios");

const app = express();
const cache = {};

app.use(morgan("dev"));

app.get("/", async (req, res) => {
  try {
    const { i, t } = req.query;

    if (!i && !t) {
      return res.status(400).json({
        error: "Please provide ?i= or ?t=",
      });
    }

    const cacheKey = i ? `i=${i}` : `t=${t.toLowerCase()}`;

    if (cache[cacheKey]) {
      return res.status(200).json(cache[cacheKey]);
    }

    const response = await axios.get("http://www.omdbapi.com/", {
      params: {
        apikey: process.env.OMDB_API_KEY,
        i,
        t,
      },
    });

    cache[cacheKey] = response.data;

    return res.status(200).json(response.data);
  } catch (error) {
    return res.status(500).json({
      error: "Failed to fetch movie data",
    });
  }
});

module.exports = app;