import express from "express";
import bcrypt from "bcryptjs";
import Center from "../models/Center.js"; // Center schema path

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const {
      centerType,
      username,
      instituteName,
      email,
      mobile,
      password,
      state,
      city,
    } = req.body;

    // Check if email or username already exists
    const existingCenter = await Center.findOne({
      $or: [{ email }, { username }],
    });

    if (existingCenter) {
      return res.status(400).json({
        success: false,
        message: "Username or Email already registered!",
      });
    }

    // Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create New Center Record
    const newCenter = new Center({
      centerType,
      username,
      instituteName,
      email,
      mobile,
      password: hashedPassword,
      state,
      city,
    });

    await newCenter.save();

    res.status(201).json({
      success: true,
      message: "Center Registered Successfully!",
      centerId: newCenter._id,
    });
  } catch (error) {
    console.error("Center Registration Error:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

export default router;