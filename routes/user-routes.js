// routes/users.js
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const SECRET_KEY = 'my_super_secret_key_123';
const saltRounds = 10;

// show form đăng ký
router.get('/register', async (req, res) => {
    res.render('register');
});

// lưu thông tin người dùng
router.post('/register', async (req, res) => {
    try {
        const user = new User({
            name: req.body.name,
            email: req.body.email,
            passwordHash: await bcrypt.hash(req.body.password, saltRounds),
        });
        await user.save();
        res.send('Register success');
    } catch (err) {
        res.send('Register fails, please try again later!');
    }
  });

  // show form đăng ký
router.get('/login', async (req, res) => {
    res.render('login');
  });
  
  // lưu thông tin người dùng
  router.post('/login', async (req, res) => {
    try {
        const email = req.body.email;
        const password = req.body.password;
        const user = await User.findOne({email: email});
        if (!user) {
            return res.status(400).send('Người dùng không tồn tại');
        }

        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if(isMatch){
            const payload = {
                userId: user._id,
                name: user.name,
                email: user.email,                
                role: user.role
            };
            const token = jwt.sign(payload, SECRET_KEY, { expiresIn: '1h' });
            res.cookie('token', token);
            res.redirect('/users/profile');
        } else {
            res.send(`Login fails!`);
        }
        
    } catch (err) {
        res.send(`Login fails, please try again later! ${err}`);
    }
});
  

// GET một user theo ID
router.get('/profile', async (req, res) => {
    const token = req.cookies.token;
    if(!token){
        return res.redirect('/users/login');
    }
    jwt.verify(token, SECRET_KEY, (err, decodedData) => {
        if (err) {
            return res.redirect('/users/login');
        }

        // Nếu hợp lệ, lưu thông tin đã giải mã vào req để các route sau sử dụng
        const data = {
            'user': decodedData
        };
        res.render('profile', data);
    });
    
});

module.exports = router;