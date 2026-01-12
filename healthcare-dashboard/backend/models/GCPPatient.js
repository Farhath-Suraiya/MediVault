const mongoose = require("mongoose");

const GCPPatientSchema = new mongoose.Schema(
  {
    userId: String,
    name: String,
    age: String,
    diagnosis: String,
    treatment: String,
    visitDate: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("gcp_patients", GCPPatientSchema);
