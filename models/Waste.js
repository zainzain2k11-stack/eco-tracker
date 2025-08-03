
const mongoose = require('mongoose');

const wasteSchema = new mongoose.Schema({
  user: String,
  plastic: Number,
  food: Number,
  paper: Number,
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Waste', wasteSchema);
