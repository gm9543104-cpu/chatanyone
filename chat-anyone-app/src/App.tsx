import React, { useState } from 'react';
import './App.css';
import ChatWindow from './components/ChatWindow';
import MessageInput from './components/MessageInput';

// Define the message structure to be used across the app
export interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
}

function App() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: 'Hello! How can I help you today?', sender: 'ai' },
  ]);

  const handleSendMessage = (text: string) => {
    if (text.trim().toLowerCase() === '/reset') {
      setMessages([
        { id: 1, text: 'Hello! How can I help you today?', sender: 'ai' },
      ]);
      return; // Exit after resetting
    }

    // Add user message
    const userMessage: Message = {
      id: Date.now(),
      text,
      sender: 'user',
    };
    setMessages(prevMessages => [...prevMessages, userMessage]);

    // Mock AI response after a short delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: Date.now() + 1, // Ensure unique ID
        text: "This is a mock AI response. I'll be much smarter soon!",
        sender: 'ai',
      };
      setMessages(prevMessages => [...prevMessages, aiResponse]);
    }, 1000);
  };

  return (
    <div className="App">
      <aside className="sidebar">
        <h2>ChatAnyone</h2>
        <nav>
          <ul>
            <li><button>New Chat</button></li>
            <li><button>History</button></li>
            <li><button>Settings</button></li>
          </ul>
        </nav>
      </aside>
      <main className="main-content">
        <header className="chat-header">
          <h3>Conversation</h3>
        </header>
        {/* The container below will ensure the ChatWindow component fills the available space */}
        <div className="chat-window-container">
          <ChatWindow messages={messages} />
        </div>
        <MessageInput onSendMessage={handleSendMessage} />
      </main>
    </div>
  );
}

export default App;
