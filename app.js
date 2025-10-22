const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// serve uploads statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// routers
const authRouter = require('./routes/auth.routes');
const userRouter = require('./routes/user.routes');

app.use('/api/auth', authRouter);
app.use('/api/users', userRouter);

const port = process.env.PORT || 3000;
const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/nnptud_upload';

mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=>{
    console.log('✅ MongoDB connected');
    app.listen(port, ()=> console.log('🚀 Server running on port', port));
  })
  .catch(err=>{
    console.error('MongoDB connection error:', err.message);
    // still start server so frontend can be used for testing uploads (uploads saved locally)
    app.listen(port, ()=> console.log('🚀 Server running on port', port, '(no DB)'));
  });
