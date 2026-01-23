# 🤖 AI-Powered Customer Support Chat Platform

An AI-powered customer support chat platform built using the **MERN stack** and **Google Gemini AI**.  
The system provides real-time, intelligent, and context-aware responses, with support for document-based grounding and role-based access control.

---

## 🚀 Features

- 🔐 User Authentication (JWT-based)
- 👥 Role-Based Access (User / Admin)
- 💬 Real-Time AI Chat (Google Gemini)
- 📄 Admin Document Upload (PDF, DOCX, TXT)
- 🧠 Context-Aware Responses (Conditional RAG)
- 💾 Persistent Chat History (MongoDB)
- 📱 Responsive UI (React + Tailwind CSS)

---

## 🧱 Tech Stack

### Frontend
- React.js
- Tailwind CSS
- Axios
- Vite

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- Multer (File Uploads)

### AI Integration
- Google Gemini (via Google AI Studio)

---

## 📂 Project Structure

ai-support-platform/
├── client/ # React Frontend
│ ├── src/
│ │ ├── components/
│ │ ├── pages/
│ │ ├── services/
│ │ └── App.jsx
│ └── package.json
├── server/ # Node.js Backend
│ ├── controllers/
│ ├── models/
│ ├── middleware/
│ ├── services/
│ ├── uploads/
│ ├── index.js
│ └── package.json
└── README.md



---

## ⚙️ Environment Variables

Create a `.env` file inside the `server` folder:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
PORT=5000


Backend setup:
cd server
npm install
npm run dev

frontend setup:
cd client
npm install
npm run dev

🧪 Testing Checklist

✅ User Registration

✅ User Login

✅ AI Chat Response

✅ Document Upload (Admin)

✅ Context-Aware Answers

✅ Unauthorized Access Blocked


🔮 Future Enhancements

Vector database for semantic search

Streaming AI responses

Multi-language support

Analytics dashboard