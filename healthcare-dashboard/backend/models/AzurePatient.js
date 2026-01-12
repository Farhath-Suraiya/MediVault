const mongoose = require("mongoose");

const AzurePatientSchema = new mongoose.Schema(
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

module.exports = mongoose.model("azure_patients", AzurePatientSchema);
