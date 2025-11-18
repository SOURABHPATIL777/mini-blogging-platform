import React from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';

import '../../styles/blog.css';

export default function BlogItem({ blog }) {
  const { user } = useAuthStore();
  const isAuthor = user?.email === blog.authorEmail;
  const preview = blog.content.substring(0, 150) + (blog.content.length > 150 ? '...' : '');

  return (
    <div className="blog-item">
      <h3><Link to={`/blog/${blog._id}`}>{blog.title}</Link></h3>
      <p>{preview}</p>
      <p className="meta">
        By <strong>{blog.authorEmail}</strong> on{' '}
        {new Date(blog.createdAt).toLocaleDateString()}
      </p>
      {isAuthor && (
        <div className="actions">
          <Link to={`/edit/${blog._id}`} className="btn btn-primary">Edit</Link>
          <Link to={`/delete/${blog._id}`} className="btn btn-danger">Delete</Link>
        </div>
      )}
    </div>
  );
}
