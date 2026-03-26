// db.js
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      // Các option khuyến nghị 2026 (hầu hết mặc định tốt rồi)
      // serverSelectionTimeoutMS: 5000,   // mặc định 30000
    });

    console.log('MongoDB kết nối thành công ✓');
  } catch (err) {
    console.error('MongoDB kết nối thất bại:', err.message);
    process.exit(1); // Thoát app nếu DB lỗi (phù hợp production)
  }
};

module.exports = connectDB;