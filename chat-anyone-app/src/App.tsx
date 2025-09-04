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
    const trimmedText = text.trim();
    const commandParts = trimmedText.split(' ');
    const command = commandParts[0].toLowerCase();

    const commandHandlers: { [key: string]: (args: string) => void } = {
      '/reset': () => {
        setMessages([
          { id: 1, text: 'Hello! How can I help you today?', sender: 'ai' },
        ]);
      },
      '/summarize': () => {
        const commandMessage: Message = { id: Date.now(), text: trimmedText, sender: 'user' };
        const summaryMessage: Message = {
          id: Date.now() + 1,
          text: `[Mock Summary]\nBased on the conversation, the main points are about building the ChatAnyone app.`,
          sender: 'ai',
        };
        setMessages(prev => [...prev, commandMessage, summaryMessage]);
      },
      '/translate': () => {
        const commandMessage: Message = { id: Date.now(), text: trimmedText, sender: 'user' };
        const lastMessage = messages.length > 0 ? messages[messages.length - 1] : null;
        const textToTranslate = lastMessage ? lastMessage.text : "nothing";
        const translatedMessage: Message = {
          id: Date.now() + 1,
          text: `[Mock Translation]\n"${textToTranslate}" is now translated.`,
          sender: 'ai',
        };
        setMessages(prev => [...prev, commandMessage, translatedMessage]);
      },
      '/search': (args) => {
        const commandMessage: Message = { id: Date.now(), text: trimmedText, sender: 'user' };
        const query = args || "something";
        const searchResult: Message = {
          id: Date.now() + 1,
          text: `[Mock Search Result for "${query}"]\nHere's what I found: [Link to result](https://www.google.com/search?q=${encodeURIComponent(query)})`,
          sender: 'ai',
        };
        setMessages(prev => [...prev, commandMessage, searchResult]);
      }
    };

    const handler = commandHandlers[command];
    if (handler) {
      const args = commandParts.slice(1).join(' ');
      handler(args);
    } else {
      // Default message handling
      const userMessage: Message = {
        id: Date.now(),
        text: trimmedText,
        sender: 'user',
      };
      setMessages(prev => [...prev, userMessage]);

      // Mock AI response
      setTimeout(() => {
        const aiResponse: Message = {
          id: Date.now() + 1,
          text: "This is a mock AI response. I'll be much smarter soon!",
          sender: 'ai',
        };
        setMessages(prev => [...prev, aiResponse]);
      }, 1000);
    }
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
