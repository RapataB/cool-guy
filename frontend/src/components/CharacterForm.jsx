import React, { useState } from 'react';

export default function CharacterForm({ onSubmit, initial = {} }) {
  const [name, setName] = useState(initial.name || '');
  const [avatarUrl, setAvatarUrl] = useState(initial.avatarUrl || '');
  const [systemPrompt, setSystemPrompt] = useState(initial.systemPrompt || '');
  const [tags, setTags] = useState((initial.tags || []).join(', '));

  const submit = (e) => {
    e.preventDefault();
    onSubmit({ name, avatarUrl, systemPrompt, tags: tags.split(',').map(t => t.trim()).filter(Boolean) });
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <input className="w-full border rounded-lg p-2" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
      <input className="w-full border rounded-lg p-2" placeholder="Avatar URL" value={avatarUrl} onChange={e=>setAvatarUrl(e.target.value)} />
      <textarea className="w-full border rounded-lg p-2" rows="5" placeholder="System prompt / personality"
        value={systemPrompt} onChange={e=>setSystemPrompt(e.target.value)} />
      <input className="w-full border rounded-lg p-2" placeholder="tags (comma separated)" value={tags} onChange={e=>setTags(e.target.value)} />
      <button className="px-4 py-2 rounded-lg bg-black text-white">Save</button>
    </form>
  );
}
