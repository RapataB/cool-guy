import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { token, user, logout } = useAuth();
  return (
    <header className="border-b bg-white">
      <nav className="max-w-5xl mx-auto p-4 flex items-center justify-between">
        <Link to="/" className="font-semibold">AI Companion</Link>
        <div className="flex items-center gap-4">
          {token ? (
            <>
              <span className="text-gray-600">Hi, {user?.displayName}</span>
              <Link to="/characters" className="hover:underline">Characters</Link>
              <button onClick={logout} className="px-3 py-1 rounded-lg border">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:underline">Login</Link>
              <Link to="/register" className="px-3 py-1 rounded-lg bg-black text-white">Sign up</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
