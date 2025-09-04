import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../lib/api';
import ChatWindow from '../components/ChatWindow.jsx';

export default function Chat() {
  const { id } = useParams();
  const [character, setCharacter] = useState(null);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    (async () => {
      const { data } = await api.get('/characters');
      const c = data.find(x => x._id === id);
      setCharacter(c);
      // (Optional) In a real app, fetch conversation history endpoint; here we only show new messages.
    })();
  }, [id]);

  const onSend = async (text) => {
    setMessages(m => [...m, { role: 'user', content: text }]);
    const { data } = await api.post('/chat/send', { characterId: id, message: text });
    setMessages(m => [...m, { role: 'assistant', content: data.reply }]);
  };

  if (!character) return <div className="max-w-3xl mx-auto p-6">Loading…</div>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-3">Chat with {character.name}</h1>
      <ChatWindow messages={messages} onSend={onSend} />
    </div>
  );
}
