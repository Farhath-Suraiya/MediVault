const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

const User = mongoose.model("User");

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  let user = await User.findOne({ email });

  // AUTO CREATE USER
  if (!user) {
    user = await User.create({
      name: "User",
      email,
      password,
    });
  }

  if (user.password !== password) {
    return res.status(401).json({ message: "Invalid password" });
  }

  res.json({
    name: user.name,
    email: user.email,
  });
});

module.exports = router;
