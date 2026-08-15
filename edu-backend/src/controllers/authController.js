const User = require('../models/userModel');
const Center = require('../models/Center'); // 👈 Extra slash remove kar diya
const bcrypt = require('bcryptjs');
const generateToken = require('../utils/generateToken');

// ==========================================
// 1. REGISTER STUDENT
// ==========================================
const registerStudent = async (req, res) => {
  try {
    const { name, email, password, mobile, category, state, city } = req.body;

    // Validation
    if (!name || !email || !password || !mobile) {
      return res.status(400).json({ message: 'Please fill all required fields' });
    }

    // Check existing student in User model
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'Student already exists with this email' });
    }

    // Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create Student in User collection
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      mobile,
      category,
      state,
      city,
      role: 'STUDENT',
    });

    if (user) {
      res.status(201).json({
        success: true,
        message: 'Student Registration successful',
        token: generateToken(user._id),
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          mobile: user.mobile,
          role: user.role,
        },
      });
    } else {
      res.status(400).json({ message: 'Invalid student data' });
    }
  } catch (error) {
    console.error('Student Registration Error:', error);
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// ==========================================
// 2. REGISTER CENTER
// ==========================================
const registerCenter = async (req, res) => {
  try {
    const { 
      centerType, 
      username, 
      instituteName, 
      email, 
      mobile, 
      password, 
      state, 
      city 
    } = req.body;

    // Validation for Center Fields
    if (!username || !instituteName || !email || !password || !mobile || !city) {
      return res.status(400).json({ message: 'Please fill all required fields' });
    }

    // 👈 User ki jagah Center model me check karein
    const centerExists = await Center.findOne({ 
      $or: [{ email }, { username }] 
    });

    if (centerExists) {
      return res.status(400).json({ message: 'Center already exists with this email or username' });
    }

    // Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 👈 User.create ki jagah Center.create use karein
    const center = await Center.create({
      centerType: centerType || 'coaching',
      username,
      instituteName,
      email,
      password: hashedPassword,
      mobile,
      state: state || 'Delhi',
      city,
    });

    if (center) {
      res.status(201).json({
        success: true,
        message: 'Center Registered Successfully',
        token: generateToken(center._id),
        user: {
          _id: center._id,
          username: center.username,
          instituteName: center.instituteName,
          email: center.email,
          role: 'CENTER',
        },
      });
    } else {
      res.status(400).json({ message: 'Invalid center data' });
    }
  } catch (error) {
    console.error('Center Registration Error:', error);
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

module.exports = {
  registerStudent,
  registerCenter,
};