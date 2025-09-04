import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../lib/api';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const nav = useNavigate();
  const { login } = useAuth();
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  async function submit(e) {
    e.preventDefault();
    setErr('');
    try {
      const { data } = await api.post('/auth/register', { displayName, email, password });
      login(data.token, data.user);
      nav('/characters');
    } catch (e) { setErr(e?.response?.data?.error || 'Register failed'); }
  }

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Create account</h1>
      {err && <div className="mb-3 text-red-600">{err}</div>}
      <form onSubmit={submit} className="space-y-3">
        <input className="w-full border rounded-lg p-2" placeholder="Display name" value={displayName} onChange={e=>setDisplayName(e.target.value)} />
        <input className="w-full border rounded-lg p-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="password" className="w-full border rounded-lg p-2" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="px-4 py-2 rounded-lg bg-black text-white">Sign up</button>
      </form>
      <p className="mt-3 text-sm text-gray-600">Already have an account? <Link to="/login" className="underline">Login</Link></p>
    </div>
  );
}
