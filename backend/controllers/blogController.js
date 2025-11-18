const Blog = require('../models/Blog');

exports.getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 }).lean();
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching blogs', error: error.message });
  }
};

exports.createBlog = async (req, res) => {
  try {
    const { title, content } = req.body;
    const { id: authorId, email: authorEmail } = req.user;

    if (!title || !content) return res.status(400).json({ message: 'Title and content are required' });

    const blog = await Blog.create({ title, content, authorId, authorEmail });

    res.status(201).json(blog);
  } catch (error) {
    res.status(500).json({ message: 'Error creating blog', error: error.message });
  }
};

exports.updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;
    const { id: userId } = req.user;

    const blog = await Blog.findById(id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    if (blog.authorId.toString() !== userId) return res.status(403).json({ message: 'Not authorized to update this blog' });

    blog.title = title || blog.title;
    blog.content = content || blog.content;
    await blog.save();

    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: 'Error updating blog', error: error.message });
  }
};

exports.deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const { id: userId } = req.user;

    const blog = await Blog.findById(id);
    if (!blog) return res.status(404).json({ message: 'Blog not found' });
    if (blog.authorId.toString() !== userId) return res.status(403).json({ message: 'Not authorized to delete this blog' });

    await Blog.findByIdAndDelete(id);
    res.json({ message: 'Blog deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting blog', error: error.message });
  }
};
