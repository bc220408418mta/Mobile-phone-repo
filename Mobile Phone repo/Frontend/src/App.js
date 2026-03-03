import React from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';
import Login    from './pages/Login';
import Insert   from './pages/Insert';
import Records  from './pages/Records';

function isLoggedIn() {
  return localStorage.getItem('loggedIn') === 'true';
}

function Navbar() {
  const nav = useNavigate();
  function logout() {
    localStorage.removeItem('loggedIn');
    nav('/login');
  }
  if (!isLoggedIn()) return null;
  return (
    <nav>
      <span className="title">📱 Mobile Phone Repository</span>
      <div>
        <Link to="/insert">Insert Record</Link>
        <Link to="/all">All Records</Link>
        <Link to="/range">Price 10K–20K</Link>
        <Link to="/premium">Price &gt;20K</Link>
        <button className="logout" onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}

function Guard({ children }) {
  return isLoggedIn() ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/login"   element={<Login />} />
        <Route path="/insert"  element={<Guard><Insert /></Guard>} />
        <Route path="/all"     element={<Guard><Records filter="all" /></Guard>} />
        <Route path="/range"   element={<Guard><Records filter="range" /></Guard>} />
        <Route path="/premium" element={<Guard><Records filter="premium" /></Guard>} />
        <Route path="*"        element={<Navigate to={isLoggedIn() ? '/all' : '/login'} />} />
      </Routes>
    </BrowserRouter>
  );
}
