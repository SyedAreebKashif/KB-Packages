const { rateLimit } = require("express-rate-limit");

const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 3,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Too many inquiries submitted. Please try again after 15 minutes.",
  },
});
module.exports = inquiryLimiter;
