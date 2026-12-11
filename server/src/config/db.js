const mongoose = require("mongoose");

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGOOSE_URI);
    console.log("DataBase Connected Successfully");
  } catch (error) {
    console.log("DataBase not connected", error);
    throw error;
  }
};
module.exports = connectDb;
