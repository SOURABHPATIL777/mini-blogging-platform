module.exports = {
  overview:
    'Mini Blogging Platform - Create, share, and manage blog posts securely',

  faqs: [
    { question: 'hi', answer: 'Hello, How can i help you?' },
    {
      question: 'How do I sign up?',
      answer:
        "Click the Sign Up button, enter your email and password (minimum 6 characters), and submit. Your account will be created immediately and you'll be logged in.",
    },
    {
      question: 'How do I log in?',
      answer:
        "Click Login, enter your email and password, and submit. If your credentials are correct, you'll be logged in and can access your dashboard.",
    },
    {
      question: 'How do I create a blog?',
      answer:
        "After logging in, click 'Create Blog' in the navigation. Enter your blog title and content, then click 'Publish'. Your blog will appear in the main list.",
    },
    {
      question: 'Can I edit my blog?',
      answer:
        "Yes! If you're the author, you'll see an 'Edit' button on your blog detail page. Click it to modify the title or content.",
    },
    {
      question: 'Can I delete my blog?',
      answer:
        "Yes! If you're the author, you'll see a 'Delete' button on your blog detail page. Click it to permanently remove your blog.",
    },
    {
      question: "Can I edit someone else's blog?",
      answer:
        'No, only the author can edit or delete their own blogs. This ensures content integrity and authorship.',
    },
    {
      question: 'Do I need to log in to read blogs?',
      answer:
        'No! All published blogs are publicly accessible. You only need to log in to create, edit, or delete your own blogs.',
    },
    {
      question: 'Is my password secure?',
      answer:
        'Yes! All passwords are hashed using bcrypt before being stored. We never store plain text passwords.',
    },
    {
      question: 'What if I forget my password?',
      answer:
        'Currently, there is no password recovery feature. You would need to create a new account with a different email.',
    },
    {
      question: 'Who can see my blog posts?',
      answer:
        "All published blogs are visible to everyone, including visitors who aren't logged in. The platform is designed for public sharing.",
    },
    {
      question: 'How many blogs can I create?',
      answer:
        "There's no limit on the number of blogs you can create. Create as many as you want!",
    },
    {
      question: 'What happens if my session expires?',
      answer:
        "If your JWT token expires, you'll be automatically logged out and redirected to the login page. Simply log in again to continue.",
    },
  ],
};
