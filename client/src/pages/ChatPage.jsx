import { useEffect, useState } from 'react';
import api from '../services/api';
import ChatWindow from '../components/ChatWindow';

export default function ChatPage() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    api.get('/messages').then(res => setMessages(res.data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto">
        <ChatWindow messages={messages} setMessages={setMessages} />
      </div>
    </div>
  );
}
