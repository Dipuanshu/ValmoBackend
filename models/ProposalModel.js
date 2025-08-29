/** @format */

const mongoose = require("mongoose");

const proposalSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      trim: true,
    },
    phoneNumber: {
      type: String,
      match: /^[0-9]{10}$/, // 10 digit phone number validation
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, // simple email validation
    },
    pincode: {
      type: String,
      match: /^[0-9]{6}$/, // 6 digit pincode
    },
    location: {
      type: String,
      trim: true,
    },
    status: { type: String, default: "pending" }, // original status field
    // Cumulative status flags
    approved: { type: Boolean, default: false },
    agreementSent: { type: Boolean, default: false },
    oneTimeFeePaid: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Proposal", proposalSchema);
