const mongoose = require('mongoose');

const centerSchema = new mongoose.Schema(
  {
    centerType: {
      type: String,
      required: true,
      enum: ["coaching", "school", "college"],
      default: "coaching",
    },
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    instituteName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    mobile: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    state: {
      type: String,
      default: "Delhi",
    },
    city: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

// 🚀 CommonJS Export (Import/Require Problem Fix)
module.exports = mongoose.model("Center", centerSchema);