const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

/* ================= MIDDLEWARE ================= */
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());

/* ================= DB ================= */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ Mongo Error:", err));

/* ================= MODELS ================= */
const UserSchema = new mongoose.Schema(
  {
    userId: { type: String, unique: true },
    name: String,
    password: String,
    loginType: String, // normal | google
  },
  { timestamps: true }
);

const User = mongoose.model("User", UserSchema);

const PatientSchema = new mongoose.Schema(
  {
    userId: String,
    cloud: String,
    name: String,
    age: String,
    gender: String,
    diagnosis: String,
    treatment: String,
    visitDate: String,
  },
  { timestamps: true }
);

const Patient = mongoose.model("Patient", PatientSchema);

/* ================= AUTH ================= */
app.post("/api/auth/login", async (req, res) => {
  try {
    const { userId, username, password } = req.body;

    /* 🟢 FIRST TIME LOGIN */
    if (!userId) {
      let user = await User.findOne({
        name: username,
        loginType: "normal",
      });

      if (!user) {
        const newUserId =
          "USER-" + Math.random().toString(36).substring(2, 8).toUpperCase();

        user = await User.create({
          userId: newUserId,
          name: username,
          password,
          loginType: "normal",
        });

        return res.json({
          success: true,
          newUser: true,
          user: {
            userId: user.userId,
            name: user.name,
            loginType: user.loginType,
          },
        });
      }

      /* Existing user but no User ID entered */
      if (user.password !== password) {
        return res.status(401).json({ success: false });
      }

      return res.json({
        success: true,
        user: {
          userId: user.userId,
          name: user.name,
          loginType: user.loginType,
        },
      });
    }

    /* 🔵 RETURNING USER */
    const user = await User.findOne({
      userId,
      loginType: "normal",
    });

    if (!user) {
      return res.status(401).json({ success: false });
    }

    if (user.name !== username || user.password !== password) {
      return res.status(401).json({ success: false });
    }

    res.json({
      success: true,
      user: {
        userId: user.userId,
        name: user.name,
        loginType: user.loginType,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});


/* ================= PATIENT ================= */
app.post("/api/patients", async (req, res) => {
  const patient = await Patient.create(req.body);
  res.json(patient);
});

app.get("/api/patients/:cloud/:userId", async (req, res) => {
  const { cloud, userId } = req.params;
  const patients = await Patient.find({ cloud, userId });
  res.json(patients);
});

app.delete("/api/patients/:id", async (req, res) => {
  await Patient.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

/* ================= SERVER ================= */
app.listen(5000, () =>
  console.log("🔥 Backend running on port 5000")
);
