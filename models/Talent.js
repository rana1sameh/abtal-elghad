const mongoose = require("mongoose");

const talentSchema = new mongoose.Schema({
  name: String,
  age: Number,
  location: String,
  talent: String,
  description: String
});

module.exports = mongoose.model("Talent", talentSchema);
