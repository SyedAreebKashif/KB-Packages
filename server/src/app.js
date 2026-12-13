const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const inquiryRoute = require("./routes/inquiry.routes");

const app = express();

// Trust Vercel / reverse-proxy headers for accurate rate limiting
app.set("trust proxy", 1);
app.use(helmet());

const allowedOrigins = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

if (allowedOrigins.length === 0 && process.env.NODE_ENV !== "production") {
  allowedOrigins.push("http://localhost:5173", "http://127.0.0.1:5173");
}

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      const corsError = new Error("Not allowed by CORS");
      corsError.status = 403;
      return callback(corsError);
    },
  }),
);

app.use(express.json({ limit: "16kb" }));

app.get("/", (req, res) => {
  res.json({ status: "ok", service: "KBP API" });
});

app.use("/api/inquiry", inquiryRoute);

// Handle malformed JSON, payload limit, CORS, and unexpected errors without leaking internals
app.use((err, req, res, next) => {
  if (err.type === "entity.too.large") {
    return res.status(413).json({ message: "Request payload is too large" });
  }
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON payload" });
  }
  if (err.status === 403) {
    return res.status(403).json({ message: "Origin not allowed" });
  }
  console.error("Unhandled error:", err.message);
  return res.status(500).json({ message: "Internal Server Error" });
});

module.exports = app;
