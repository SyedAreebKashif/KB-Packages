const mongoose = require("mongoose");

let cachedPromise = null;

const connectDb = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!process.env.MONGOOSE_URI) {
    throw new Error("MONGOOSE_URI is not configured");
  }

  if (!cachedPromise) {
    cachedPromise = mongoose
      .connect(process.env.MONGOOSE_URI)
      .then((conn) => {
        console.log("DataBase Connected Successfully");
        return conn;
      })
      .catch((error) => {
        cachedPromise = null;
        console.log("DataBase not connected:", error.message);
        throw error;
      });
  }

  return cachedPromise;
};
module.exports = connectDb;
