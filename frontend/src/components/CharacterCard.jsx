import React from 'react';
import { Link } from 'react-router-dom';

export default function CharacterCard({ c }) {
  return (
    <div className="p-4 bg-white rounded-xl shadow-sm border">
      <div className="flex items-center gap-3">
        <img src={c.avatarUrl || 'https://placehold.co/64x64'} className="w-16 h-16 rounded-full object-cover" />
        <div>
          <h3 className="font-semibold">{c.name}</h3>
          <div className="text-xs text-gray-500">{(c.tags || []).join(' • ')}</div>
        </div>
      </div>
      <p className="text-gray-600 mt-3 line-clamp-3">{c.systemPrompt}</p>
      <div className="mt-4 flex gap-2">
        <Link to={`/chat/${c._id}`} className="px-3 py-1 rounded-lg bg-black text-white text-sm">Chat</Link>
      </div>
    </div>
  );
}
