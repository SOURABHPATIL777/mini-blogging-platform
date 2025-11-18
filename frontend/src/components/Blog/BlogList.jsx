import React from 'react';
import { useBlogStore } from '../../store/blogStore';
import BlogItem from './BlogItem';

import '../../styles/blog.css';

export default function BlogList() {
  const { blogs, loading } = useBlogStore();

  if (loading) return <div className="loading">Loading blogs...</div>;

  return (
    <div className="blog-list">
      {blogs.length === 0 ? (
        <p>No blogs yet. <a href="/create">Create one!</a></p>
      ) : (
        blogs.map((blog) => <BlogItem key={blog._id} blog={blog} />)
      )}
    </div>
  );
}
