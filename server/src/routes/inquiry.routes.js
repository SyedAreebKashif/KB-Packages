const express = require("express");
const { createInquiry } = require("../controllers/inquiry.controller");
const inquiryMiddleware = require("../middlewares/inquiry.ratelimit");
const router = express.Router();

router.post("/create-inquiry", inquiryMiddleware, createInquiry);

module.exports = router;
