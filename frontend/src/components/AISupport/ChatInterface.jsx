import React, { useState } from 'react';
import useApi from '../../hooks/useApi';

import '../../styles/chat.css';

export default function ChatInterface() {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi! I'm the AI assistant. Ask me anything about the blogging platform!", sender: 'ai' }
  ]);
  const [input, setInput] = useState('');
  const { loading, request } = useApi();

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = { id: Date.now(), text: input, sender: 'user' };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    const result = await request('POST', '/ai/query', { question: input });
    
    if (result.success) {
      const aiMsg = { id: Date.now() + 1, text: result.data.answer, sender: 'ai' };
      setMessages((prev) => [...prev, aiMsg]);
    } else {
      const errorMsg = { id: Date.now() + 1, text: 'Sorry, I had trouble answering that.', sender: 'ai' };
      setMessages((prev) => [...prev, errorMsg]);
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h2>AI Support Assistant</h2>
      </div>
      <div className="chat-messages">
        {messages.map((msg) => (
          <div key={msg.id} className={`message ${msg.sender}`}>
            <p>{msg.text}</p>
          </div>
        ))}
        {loading && <div className="message ai loading"><p>Thinking...</p></div>}
      </div>
      <div className="chat-input">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask me anything..."
        />
        <button onClick={handleSend} disabled={loading}>Send</button>
      </div>
    </div>
  );
}
