const { rateLimit } = require("express-rate-limit");

const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 3,
});
module.exports = inquiryLimiter;
