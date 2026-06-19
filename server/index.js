/**
 * Kidrove Workshop – Express API Server
 */

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { body, validationResult } = require("express-validator");

const app = express();
const PORT = process.env.PORT || 5000;

// ================= Middleware =================

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
  })
);

app.use(express.json());

// ================= MongoDB =================

const MONGO_URI = process.env.MONGO_URI;

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
  })
  .catch((err) => {
    console.log("❌ MongoDB Connection Error:");
    console.log(err.message);
  });

// ================= Schema =================

const enquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    workshop: {
      type: String,
      default: "AI & Robotics Summer Workshop 2026",
    },
  },
  {
    timestamps: true,
  }
);

const Enquiry = mongoose.model("Enquiry", enquirySchema);

// ================= Validation =================

const enquiryValidation = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 2 })
    .withMessage("Name should be at least 2 characters"),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email"),

  body("phone")
    .trim()
    .notEmpty()
    .withMessage("Phone is required")
    .matches(/^[6-9]\d{9}$/)
    .withMessage("Invalid Indian mobile number"),
];

// ================= Routes =================

// Root Route
app.get("/", (req, res) => {
  res.send("Kidrove API is running 🚀");
});

// /api Route
app.get("/api", (req, res) => {
  res.json({
    success: true,
    message: "Kidrove API is running",
  });
});

// Health Check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
  });
});

// POST Enquiry

app.post("/api/enquiry", enquiryValidation, async (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(422).json({
      success: false,
      errors: errors.array(),
    });
  }

  const { name, email, phone } = req.body;

  try {
    const enquiry = await Enquiry.create({
      name,
      email,
      phone,
    });

    console.log("📩 New enquiry:", enquiry);

    return res.status(201).json({
      success: true,
      message: `Thanks ${name}! Registration successful.`,
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
});

// 404 Route

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// ================= Start Server =================

app.listen(PORT, () => {
  console.log(`🚀 Kidrove API running on http://localhost:${PORT}`);
});