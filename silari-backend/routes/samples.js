const express = require("express");
const router = express.Router();
const Sample = require("../models/Sample");

// Create sample
router.post("/create", async (req, res) => {
  try {
    const sample = new Sample(req.body);
    await sample.save();
    res.json({ message: "Sampel tanah diajukan", sample });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all samples
router.get("/", async (req, res) => {
  try {
    const samples = await Sample.find().populate("userId");
    res.json(samples);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
