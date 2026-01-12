const express = require("express");
const router = express.Router();
const Patient = require("../models/Patient");

/* Add Patient */
router.post("/add-patient", async (req, res) => {
  try {
    const patient = new Patient(req.body);
    await patient.save();
    res.status(201).json(patient);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/* Get Patients */
router.get("/patients", async (req, res) => {
  const { email } = req.query;
  const patients = await Patient.find({ email });
  res.json(patients);
});

/* Delete Patient */
router.delete("/patients/:id", async (req, res) => {
  try {
    await Patient.findByIdAndDelete(req.params.id);
    res.json({ message: "Patient deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;
