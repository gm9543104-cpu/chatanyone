import React from 'react';
import './ChatWindow.css';
import { Message } from '../App'; // Import Message interface from App

interface ChatWindowProps {
  messages: Message[];
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages }) => {
  return (
    <div className="chat-window-component">
      {messages.map((msg) => (
        <div key={msg.id} className={`message ${msg.sender}`}>
          <p>{msg.text}</p>
        </div>
      ))}
    </div>
  );
};

export default ChatWindow;
