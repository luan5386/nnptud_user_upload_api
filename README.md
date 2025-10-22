# NNPTUD - User Upload API

This project implements:
- User register & login (JWT)
- Upload avatar (single) for logged-in users
- Upload multiple images (no DB link) for logged-in users
- Simple frontend HTML to test uploads

## Setup

1. Install dependencies
```
npm install
```

2. Create `.env` file with your MongoDB connection string and JWT secret, e.g.
```
MONGO_URI=mongodb+srv://<user>:<pass>@cluster0.example.mongodb.net/nnptud?retryWrites=true&w=majority
PORT=3000
JWT_SECRET=some_secret_here
```

3. Start server
```
node app.js
```

4. Open `frontend/index.html` in browser to test uploads (use token after login).

Routes:
- POST /api/auth/register  { username, password, email }
- POST /api/auth/login     { username, password } -> returns { token }
- POST /api/users/upload-avatar (header Authorization: Bearer <token>) multipart form field `avatar`
- POST /api/users/upload-multi (header Authorization: Bearer <token>) multipart form field `images` (multiple)
