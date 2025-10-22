const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user.model');
const secret = process.env.JWT_SECRET || 'change_this_secret';

// register
router.post('/register', async (req, res) => {
  try{
    const { username, password, email } = req.body;
    if(!username || !password || !email) return res.status(400).json({ message: 'Missing fields' });
    const exists = await User.findOne({ $or: [{ username }, { email }] });
    if(exists) return res.status(400).json({ message: 'User or email exists' });
    const hash = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hash, email });
    await user.save();
    res.status(201).json({ message: 'Registered', userId: user._id });
  }catch(err){
    res.status(500).json({ message: err.message });
  }
});

// login
router.post('/login', async (req, res) => {
  try{
    const { username, password } = req.body;
    if(!username || !password) return res.status(400).json({ message: 'Missing fields' });
    const user = await User.findOne({ username });
    if(!user) return res.status(400).json({ message: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.password);
    if(!ok) return res.status(400).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user._id, username: user.username }, secret, { expiresIn: '7d' });
    res.json({ token });
  }catch(err){
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
