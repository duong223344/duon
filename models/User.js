
// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Tên không được để trống'],
    trim: true,
    minlength: [2, 'Tên phải dài ít nhất 2 ký tự']
  },
  email: {
    type: String,
    required: true,
    unique: true,          // tạo index unique
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Email không hợp lệ']
  },
  passwordHash: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['user', 'admin', 'moderator'],
    default: 'user'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true          // tự động thêm updatedAt
});

// Tạo index cho tìm kiếm nhanh (nếu cần)
userSchema.index({ email: 1 });

// Export model
module.exports = mongoose.model('User', userSchema);