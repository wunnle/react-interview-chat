import { useState, useEffect } from 'react';
import type { Message } from './types';
import { fetchMessages, sendMessage, deleteMessage } from './services/api';
import ChatWindow from './components/ChatWindow';
import './App.css';

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    
    fetchMessages()
      .then((data) => {
        setMessages(data);
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
  });

  const handleSendMessage = async (text: string) => {
    try {
      setIsTyping(true);
      
      const newMessage = await sendMessage(text);
      
      messages.push(newMessage);
      setMessages(messages);
      
      setIsTyping(false);
    } catch {
      setError('Failed to send message');
      setIsTyping(false);
    }
  };

  const handleDeleteMessage = async (id: string) => {
    try {
      await deleteMessage(id);
      
      setMessages(prev => prev.filter(m => m.id !== id));
    } catch {
      setError('Failed to delete message');
    }
  };

  return (
    <div className="app">
      <ChatWindow
        messages={messages}
        isLoading={isLoading}
        error={error}
        isTyping={isTyping}
        onSendMessage={handleSendMessage}
        onDeleteMessage={handleDeleteMessage}
      />
    </div>
  );
}

export default App;
