const mongoose = require("mongoose");

const inquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    product: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
    },
    message: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);
const inquiryModel = mongoose.model("inquiry", inquirySchema);
module.exports = inquiryModel;
