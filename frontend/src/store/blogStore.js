import { create } from 'zustand';

export const useBlogStore = create((set) => ({
  blogs: [],
  loading: false,
  error: null,

  setBlogs: (blogs) => set({ blogs }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),

  addBlog: (blog) => set((state) => ({ blogs: [blog, ...state.blogs] })),

  updateBlog: (id, updatedBlog) =>
    set((state) => ({
      blogs: state.blogs.map((blog) =>
        blog._id === id ? updatedBlog : blog
      ),
    })),

  deleteBlog: (id) => set((state) => ({
    blogs: state.blogs.filter((blog) => blog._id !== id)
  }))
}));
