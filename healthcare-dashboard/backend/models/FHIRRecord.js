const mongoose = require("mongoose");

const FHIRRecordSchema = new mongoose.Schema(
  {
    userEmail: String,
    patientId: String,
    fhirData: Object,
  },
  { timestamps: true }
);

module.exports = mongoose.model("FHIRRecord", FHIRRecordSchema);
