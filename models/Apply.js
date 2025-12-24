const mongoose = require("mongoose");

const applySchema = new mongoose.Schema({
  name: String,
  age: Number,
  phone: String,
  address: String,
  talent: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Apply", applySchema);
