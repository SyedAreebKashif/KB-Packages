const inquiryModel = require("../models/inquiry.model");
const sendInquiryEmail = require("../utils/sendEmail");

const createInquiry = async (req, res) => {
  try {
    const { name, email, phone, product, quantity, message } = req.body;

    if (!name || !email || !phone || !product) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    const inquiry = await inquiryModel.create({
      name,
      email,
      phone,
      product,
      quantity,
      message,
    });

    try {
      await sendInquiryEmail(inquiry);
    } catch (emailError) {
      console.log("Email failed:", emailError.message);
    }

    res.status(201).json({
      message: "Your inquiry has been submitted",
      inquiry,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

module.exports = { createInquiry };
