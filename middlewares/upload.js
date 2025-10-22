const multer = require('multer');
const path = require('path');
const fs = require('fs');

const avatarsDir = path.join(__dirname, '..', 'uploads', 'avatars');
const multiDir = path.join(__dirname, '..', 'uploads', 'multi');

// ensure directories exist
[avatarsDir, multiDir].forEach(d => {
  if(!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

const storageAvatar = multer.diskStorage({
  destination: function(req, file, cb){
    cb(null, avatarsDir);
  },
  filename: function(req, file, cb){
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + '-' + Math.round(Math.random()*1E9) + ext);
  }
});

const storageMulti = multer.diskStorage({
  destination: function(req, file, cb){
    cb(null, multiDir);
  },
  filename: function(req, file, cb){
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + '-' + Math.round(Math.random()*1E9) + ext);
  }
});

const avatarUpload = multer({ storage: storageAvatar });
const multiUpload = multer({ storage: storageMulti });

module.exports = { avatarUpload, multiUpload };
