const express = require('express');
const connectDB = require('./config/db');
const cookieParser = require('cookie-parser');
require('dotenv').config(); // nếu dùng file .env

const app = express();
const port = process.env.PORT || 3000;

// Cấu hình View Engine
app.set('view engine', 'ejs');
app.set('views', './views');

// Kết nối DB ngay khi app khởi động
connectDB();

app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // Hỗ trợ nếu dữ liệu gửi lên dạng JSON (API)

const userRouter = require('./routes/user-routes');
app.use('/users', userRouter);

// Route cơ bản
app.get('/', (req, res) => {
  res.send('Xin chào! Đây là server Express đầu tiên của bạn 🚀');
});

// Khởi động server
app.listen(port, () => {
  console.log(`Server đang chạy tại http://localhost:${port}`);
});