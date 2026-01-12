const mongoose = require("mongoose");

const PatientSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    age: { type: Number, required: true },
    gender: { type: String },
    diagnosis: { type: String },
    treatment: { type: String },
    visitDate: { type: String },
    email: { type: String, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Patient", PatientSchema);
