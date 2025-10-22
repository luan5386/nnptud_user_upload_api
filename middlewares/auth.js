const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

const secret = process.env.JWT_SECRET || 'change_this_secret';

async function verifyToken(req, res, next){
  const auth = req.headers['authorization'];
  if(!auth) return res.status(401).json({ message: 'No token' });
  const parts = auth.split(' ');
  if(parts.length !== 2) return res.status(401).json({ message: 'Bad auth header' });
  const token = parts[1];
  try{
    const payload = jwt.verify(token, secret);
    // attach user id & username to request
    req.user = { id: payload.id, username: payload.username };
    next();
  }catch(err){
    return res.status(401).json({ message: 'Invalid token' });
  }
}

module.exports = { verifyToken };
