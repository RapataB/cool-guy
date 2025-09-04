import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-3">AI Companion</h1>
        <p className="text-gray-700 mb-6">Chat with custom AI characters. Create your own personalities and keep your conversations saved.</p>
        <div className="flex gap-3">
          <Link className="px-4 py-2 rounded-xl bg-black text-white" to="/register">Get Started</Link>
          <Link className="px-4 py-2 rounded-xl border" to="/characters">Browse Characters</Link>
        </div>
      </main>
    </div>
  );
}
