require("dotenv").config();
const app = require("../src/app");
const connectDb = require("../src/config/db");

module.exports = async (req, res) => {
  try {
    await connectDb();
    return app(req, res);
  } catch (error) {
    console.error("Serverless handler error:", error.message);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
