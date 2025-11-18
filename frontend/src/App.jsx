import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import { useBlogStore } from './store/blogStore';
import useApi from './hooks/useApi';

import Header from './components/Layout/Header';
import SignupForm from './components/Auth/SignupForm';
import LoginForm from './components/Auth/LoginForm';
import BlogList from './components/Blog/BlogList';
import BlogForm from './components/Blog/BlogForm';
import ChatInterface from './components/AISupport/ChatInterface';

import './App.css';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? children : <Navigate to="/login" />;
}

function App() {
  const { setBlogs } = useBlogStore();
  const { request } = useApi();

  useEffect(() => {
    const fetchBlogs = async () => {
      const result = await request('GET', '/blogs');
      if (result.success) {
        setBlogs(result.data);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <Router>
      <Header />
      <div className="container">
        <Routes>
          <Route path="/" element={<BlogList />} />
          <Route path="/signup" element={<SignupForm />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/create" element={<ProtectedRoute><BlogForm /></ProtectedRoute>} />
          <Route path="/ai-support" element={<ChatInterface />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
