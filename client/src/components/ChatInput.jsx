import { useState } from 'react';

export default function ChatInput({ onSend }) {
  const [text, setText] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!text) return;
    onSend(text);
    setText('');
  };

  return (
    <form onSubmit={submit} className="flex gap-2">
      <input
        className="flex-1 border p-2 rounded"
        placeholder="Ask a question..."
        value={text}
        onChange={e => setText(e.target.value)}
      />
      <button className="bg-blue-600 text-white px-4 rounded">Send</button>
    </form>
  );
}
