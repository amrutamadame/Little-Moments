//Serves the API, starting with GET /api/cards. It will be small; add score routes later only if we decide to save scores or build a leaderboard.
const express = require("express");
const db = require("../db/connection");

const router = express.Router();

//GET /api/cards
router.get("/", (req, res) => {
  try {
    const cards = db.prepare("SELECT * FROM cards").all();
    res.json(cards);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not load cards" });
  }
});

module.exports = router;
