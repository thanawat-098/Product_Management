const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("เชื่อมต่อ MongoDB");
  } catch (err) {
    console.error(" การเชื่อมต่อ MongoDB ล้มเหลว:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
