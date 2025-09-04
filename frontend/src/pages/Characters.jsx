import React, { useEffect, useState } from 'react';
import api from '../lib/api';
import CharacterCard from '../components/CharacterCard.jsx';
import CharacterForm from '../components/CharacterForm.jsx';

export default function Characters() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const { data } = await api.get('/characters');
    setList(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const create = async (payload) => {
    await api.post('/characters', payload);
    await load();
  };

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Characters</h1>
      <div className="grid md:grid-cols-3 gap-4">
        {loading ? 'Loading…' : list.map(c => <CharacterCard key={c._id} c={c} />)}
      </div>
      <div className="p-4 bg-white border rounded-xl">
        <h2 className="font-semibold mb-3">Create your own</h2>
        <CharacterForm onSubmit={create} />
      </div>
    </div>
  );
}
