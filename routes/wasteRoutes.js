
const express = require('express');
const router = express.Router();
const Waste = require('../models/Waste');

router.post('/add', async (req, res) => {
  const { user, plastic, food, paper } = req.body;
  try {
    const entry = new Waste({ user, plastic, food, paper });
    await entry.save();
    res.json({ message: 'Data added successfully!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:user', async (req, res) => {
  try {
    const data = await Waste.find({ user: req.params.user });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
