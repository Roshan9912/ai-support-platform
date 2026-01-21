export default function MessageBubble({ message }) {
  const isUser = message.sender === 'user';
  return (
    <div className={`mb-2 flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`${isUser ? 'bg-blue-600 text-white' : 'bg-gray-300'} p-2 rounded max-w-[75%]`}>
        {message.text}
      </div>
    </div>
  );
}
