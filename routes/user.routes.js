const express = require('express');
const router = express.Router();
const User = require('../models/user.model');
const { verifyToken } = require('../middlewares/auth');
const { avatarUpload, multiUpload } = require('../middlewares/upload');

// get basic user info
router.get('/me', verifyToken, async (req, res) => {
  const u = await User.findById(req.user.id).select('-password');
  if(!u) return res.status(404).json({ message: 'Not found' });
  res.json(u);
});

// upload avatar (single)
router.post('/upload-avatar', verifyToken, avatarUpload.single('avatar'), async (req, res) => {
  try{
    if(!req.file) return res.status(400).json({ message: 'No file' });
    const url = `${req.protocol}://${req.get('host')}/uploads/avatars/${req.file.filename}`;
    await User.findByIdAndUpdate(req.user.id, { avatarUrl: url });
    res.json({ message: 'Upload successful', avatarUrl: url });
  }catch(err){
    res.status(500).json({ message: err.message });
  }
});

// upload multiple images
router.post('/upload-multi', verifyToken, multiUpload.array('images', 10), async (req, res) => {
  try{
    if(!req.files || req.files.length === 0) return res.status(400).json({ message: 'No files' });
    const urls = req.files.map(f => `${req.protocol}://${req.get('host')}/uploads/multi/${f.filename}`);
    // optionally, you could save these URLs to DB associated with user
    res.json({ message: 'Upload multiple successful', files: urls });
  }catch(err){
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
