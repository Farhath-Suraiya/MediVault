const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
  name: String,
  age: Number,
  gender: String,
  diagnosis: String,
  treatment: String,
  visitDate: String,
  email: String,
});

module.exports = mongoose.model("Patient", patientSchema);
