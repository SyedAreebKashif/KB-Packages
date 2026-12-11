const express = require("express");
const inquiryRoute = require("./routes/inquiry.routes");
const app = express();
app.use(express.json());
app.use("/api/inquiry", inquiryRoute);
module.exports = app;
