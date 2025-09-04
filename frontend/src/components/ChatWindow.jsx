import React, { useEffect, useRef } from 'react';

export default function ChatWindow({ messages, onSend }) {
  const ref = useRef(null);
  useEffect(() => { ref.current?.scrollTo(0, ref.current.scrollHeight); }, [messages]);

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      const val = e.currentTarget.value.trim();
      if (val) onSend(val);
      e.currentTarget.value = '';
    }
  };

  return (
    <div className="flex flex-col h-[70vh]">
      <div ref={ref} className="flex-1 overflow-y-auto space-y-2 p-3 bg-gray-100 rounded-xl">
        {messages.map((m, i) => (
          <div key={i} className={`max-w-[80%] p-3 rounded-2xl ${m.role === 'user' ? 'bg-black text-white self-end ml-auto' : 'bg-white border'}`}>
            {m.content}
          </div>
        ))}
      </div>
      <textarea className="mt-3 border rounded-xl p-3" rows="2" placeholder="Type a message and press Enter"
        onKeyDown={handleKey} />
    </div>
  );
}
