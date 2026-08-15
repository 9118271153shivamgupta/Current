const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: 6,
    },
    mobile: {
      type: String,
      required: [true, 'Mobile number is required'],
    },
    category: {
      type: String,
      enum: ['competitive', 'school', 'college'],
      default: 'competitive',
    },
    state: {
      type: String,
      default: 'Delhi',
    },
    city: {
      type: String,
      default: '',
    },
  role: {
    type: String,
    enum: [
      "Competitive Exam Student",
      "School Student",
      "College Student",
      "STUDENT",
      "CENTER",
      "ADMIN"
    ],
    default: "STUDENT",
  },
  },
  {
    timestamps: true, // createdAt aur updatedAt auto manage karega
  }
);

module.exports = mongoose.model('User', userSchema);