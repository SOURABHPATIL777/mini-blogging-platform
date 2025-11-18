import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

import '../../styles/header.css';

export default function Header() {
  const { isAuthenticated, user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          <h1>📝 Mini Blog</h1>
        </Link>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/ai-support">AI Support</Link>
          {isAuthenticated && <Link to="/create">Create Blog</Link>}
        </nav>
        <div className="auth-section">
          {isAuthenticated ? (
            <>
              <span>Welcome, {user.email}</span>
              <button onClick={handleLogout} className="btn btn-danger">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-primary">Login</Link>
              <Link to="/signup" className="btn btn-primary">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
