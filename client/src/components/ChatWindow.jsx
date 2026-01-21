import { useState } from 'react';
import api from '../services/api';
import MessageBubble from './MessageBubble';
import ChatInput from './ChatInput';

export default function ChatWindow({ messages, setMessages }) {
  const [loading, setLoading] = useState(false);

  const sendMessage = async (text) => {
    setLoading(true);
    setMessages(prev => [...prev, { sender: 'user', text }]);

    const res = await api.post('/chat', { message: text });
    setMessages(prev => [...prev, { sender: 'ai', text: res.data.reply }]);
    setLoading(false);
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="h-96 overflow-y-auto border mb-3 p-2">
        {messages.map((m, i) => <MessageBubble key={i} message={m} />)}
        {loading && <p className="text-gray-500">AI typing...</p>}
      </div>
      <ChatInput onSend={sendMessage} />
    </div>
  );
}
