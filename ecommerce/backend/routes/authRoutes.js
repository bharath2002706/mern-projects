const express = require('express');
const router = express.Router();
const User = require('../models/User');
const nodemailer = require('nodemailer');
require('dotenv').config();

// 📌 Register Route
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpire = Date.now() + 5 * 60 * 1000;

    const newUser = new User({
      name,
      email,
      password,
      otp,
      otpExpire,
      isVerified: false,
    });

    await newUser.save();

    // 📧 Send OTP
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.MAIL_USER,
      to: email,
      subject: 'OTP Verification',
      text: `Your OTP is ${otp}. It expires in 5 minutes.`,
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error("Email error:", error.message);
      } else {
        console.log("✅ OTP Email sent:", info.response);
      }
    });

    res.status(201).json({ message: 'User registered. OTP sent to email.' });

  } catch (err) {
    console.error("Register error:", err.message);
    res.status(500).json({ error: 'Registration failed' });
  }
});

// 🔐 OTP Verification
router.post('/verify-otp', async (req, res) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    return res.status(400).json({ error: 'Email and OTP are required' });
  }

  try {
    const user = await User.findOne({ email });

    if (!user) return res.status(404).json({ error: 'User not found' });

    if (user.otp !== otp) {
      return res.status(400).json({ error: 'Invalid OTP' });
    }

    if (user.otpExpire < Date.now()) {
      return res.status(400).json({ error: 'OTP expired' });
    }

    user.isVerified = true;
    user.otp = null;
    user.otpExpire = null;
    await user.save();

    res.status(200).json({ message: '✅ Email verified successfully' });

  } catch (err) {
    console.error("OTP verify error:", err.message);
    res.status(500).json({ error: 'OTP verification failed' });
  }
});

// 🔑 Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  try {
    const user = await User.findOne({ email });

    if (!user) return res.status(401).json({ error: 'User not found' });

    if (user.password !== password) {
      return res.status(401).json({ error: 'Incorrect password' });
    }

    if (!user.isVerified) {
      return res.status(403).json({ error: 'Please verify your email first' });
    }

    res.status(200).json({ token: 'dummy-token', message: 'Login successful' });

  } catch (err) {
    console.error("Login error:", err.message);
    res.status(500).json({ error: 'Login failed' });
  }
});

module.exports = router;
