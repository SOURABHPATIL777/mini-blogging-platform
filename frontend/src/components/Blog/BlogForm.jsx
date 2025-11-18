import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBlogStore } from '../../store/blogStore';
import useApi from '../../hooks/useApi';

import '../../styles/forms.css';

export default function BlogForm() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { addBlog } = useBlogStore();
  const { loading, request } = useApi();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!title || !content) {
      setError('Please fill in all fields');
      return;
    }

    const result = await request('POST', '/blogs', { title, content });
    
    if (result.success) {
      addBlog(result.data);
      navigate('/');
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="form-container">
      <h2>Create New Blog</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Blog Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Blog Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="10"
        />
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={loading}>
          {loading ? 'Publishing...' : 'Publish'}
        </button>
      </form>
    </div>
  );
}
