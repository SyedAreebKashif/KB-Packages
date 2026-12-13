const inquiryModel = require("../models/inquiry.model");
const sendInquiryEmail = require("../utils/sendEmail");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const createInquiry = async (req, res) => {
  try {
    const { name, email, phone, product, quantity, message } = req.body || {};

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof phone !== "string" ||
      typeof product !== "string"
    ) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();
    const cleanProduct = product.trim();
    const cleanMessage = typeof message === "string" ? message.trim() : "";

    if (!cleanName || !cleanEmail || !cleanPhone || !cleanProduct) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    if (!EMAIL_REGEX.test(cleanEmail) || cleanEmail.length > 254) {
      return res.status(400).json({
        message: "Please provide a valid email address",
      });
    }

    if (
      cleanName.length > 100 ||
      cleanPhone.length > 30 ||
      cleanProduct.length > 100 ||
      cleanMessage.length > 2000
    ) {
      return res.status(400).json({
        message: "One or more fields exceed the allowed length",
      });
    }

    let parsedQuantity;
    if (quantity !== undefined && quantity !== null && quantity !== "") {
      const numericQty = Number(quantity);
      if (!Number.isInteger(numericQty) || numericQty < 1) {
        return res.status(400).json({
          message: "Quantity must be a positive whole number",
        });
      }
      parsedQuantity = numericQty;
    }

    const inquiry = await inquiryModel.create({
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      product: cleanProduct,
      quantity: parsedQuantity,
      message: cleanMessage || undefined,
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
    console.log("Inquiry error:", error.message);
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

module.exports = { createInquiry };
