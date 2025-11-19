const express = require('express');
const House = require('../models/House');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all houses
router.get('/', async (req, res) => {
  try {
    const houses = await House.find();
    res.json(houses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add a house (protected)
router.post('/', auth, async (req, res) => {
  try {
    const house = new House(req.body);
    await house.save();
    res.status(201).json(house);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
