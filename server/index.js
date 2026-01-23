require('dotenv').config();
const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');
const auth = require('./middleware/auth');
const authCtrl = require('./controllers/authController');
const chatCtrl = require('./controllers/chatController');
const docCtrl = require('./controllers/documentController');

connectDB();
console.log('Gemini Key Loaded:', !!process.env.GEMINI_API_KEY);

const app = express();

/* ✅ CORS – Codespaces SAFE */
app.use(cors({
  origin: [
    'https://curly-space-engine-wrp95q4g9xwhw6-5173.app.github.dev'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

/* ✅ HANDLE PREFLIGHT EXPLICITLY */
app.use((req, res, next) => {
  if (req.method === 'OPTIONS') {
    res.header('Access-Control-Allow-Origin', req.headers.origin);
    res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    return res.sendStatus(200);
  }
  next();
});

app.use(express.json());

/* Routes */
app.post('/api/auth/register', authCtrl.register);
app.post('/api/auth/login', authCtrl.login);
app.post('/api/chat', auth, chatCtrl.sendMessage);
app.get('/api/messages', auth, chatCtrl.getMessages);
app.post('/api/docs', auth, docCtrl.uploadMiddleware, docCtrl.upload);

app.listen(5000, '0.0.0.0', () => {
  console.log('Server running on 5000');
});

