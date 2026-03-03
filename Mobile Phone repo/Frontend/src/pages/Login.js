import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Login() {
  // Pre-filled with Admin / Admin as required
  const [username, setUsername] = useState('Admin');
  const [password, setPassword] = useState('Admin');
  const [msg, setMsg]           = useState('');
  const nav = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    setMsg('');
    try {
      const res = await axios.post('/api/auth/login', { username, password });
      if (res.data.success) {
        localStorage.setItem('loggedIn', 'true');
        nav('/all');
      }
    } catch (err) {
      setMsg(err.response?.data?.message || 'Invalid username or password');
    }
  }

  return (
    <div className="login-wrap">
      <div className="login-box">
        <h2>📱 Mobile Repository</h2>
        <p>CS619 — Login to continue</p>

        {msg && <div className="msg error">{msg}</div>}

        <form onSubmit={handleLogin}>
          <input
            value={username}
            onChange={e => setUsername(e.target.value)}
            placeholder="Username"
          />
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Password"
          />
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}
