'use client';
import { useState } from 'react';

export default function FounderLoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (data.success) window.location.href = '/founder';
    else setError(data.error || 'Login failed');
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <div className="bg-[#1A1A1A] p-10 rounded-2xl border border-[#262626] w-full max-w-md">
        <div className="text-center mb-8">
          <img src="/logo.png" alt="Logo" className="w-16 h-16 mx-auto mb-4 rounded-xl" />
          <h1 className="text-2xl font-bold text-yellow-500">Founder Portal</h1>
          <p className="text-gray-500 text-sm">Namkham Academy</p>
        </div>
        {error && <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg mb-4 text-sm flex items-center gap-2"><i className="fas fa-exclamation-circle"></i> {error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-4"><label className="text-gray-400 text-sm mb-1 block">Username</label><input value={username} onChange={e => setUsername(e.target.value)} className="w-full p-3 bg-black border border-[#262626] rounded-lg text-white focus:border-yellow-500 focus:outline-none" required autoFocus /></div>
          <div className="mb-6 relative"><label className="text-gray-400 text-sm mb-1 block">Password</label><input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} className="w-full p-3 bg-black border border-[#262626] rounded-lg text-white focus:border-yellow-500 focus:outline-none pr-12" required /><button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 bottom-3 text-gray-500 hover:text-yellow-500"><i className={`fas ${showPass ? 'fa-eye-slash' : 'fa-eye'}`}></i></button></div>
          <button type="submit" className="w-full p-3 bg-yellow-500 text-black font-semibold rounded-lg hover:bg-yellow-400 transition">Sign In</button>
        </form>
      </div>
    </div>
  );
}