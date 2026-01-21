require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const auth = require('./middleware/auth');
const authCtrl = require('./controllers/authController');
const chatCtrl = require('./controllers/chatController');
const docCtrl = require('./controllers/documentController');

connectDB();
const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/auth/register', authCtrl.register);
app.post('/api/auth/login', authCtrl.login);
app.post('/api/chat', auth, chatCtrl.chat);
app.get('/api/messages', auth, chatCtrl.getMessages);
app.post('/api/docs', auth, docCtrl.uploadMiddleware, docCtrl.upload);

app.listen(5000, () => console.log('Server running on 5000'));
