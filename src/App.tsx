import { useState, useEffect } from 'react';
import type { Message } from './types';
import { fetchMessages, sendMessage, deleteMessage } from './services/api';
import ChatWindow from './components/ChatWindow';
import './App.css';

function App() {
  // Messy state management - candidate should extract to useMessages hook
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);

  // BUG #1: Missing dependency array - causes infinite loop!
  // BUG #2: No cleanup for async operation
  // BUG #3: Error handling is incomplete
  useEffect(() => {
    setIsLoading(true);
    
    fetchMessages()
      .then((data) => {
        setMessages(data);
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
        // BUG: Error message is not set!
      });
  });

  // Messy inline handler - should be part of useMessages hook
  const handleSendMessage = async (text: string) => {
    try {
      // Simulate typing indicator
      setIsTyping(true);
      
      const newMessage = await sendMessage(text);
      
      // BUG #4: Direct state mutation instead of creating new array
      messages.push(newMessage);
      setMessages(messages);
      
      setIsTyping(false);
    } catch (err) {
      setError('Failed to send message');
      setIsTyping(false);
    }
  };

  // Messy inline handler - should be part of useMessages hook
  const handleDeleteMessage = async (id: string) => {
    try {
      await deleteMessage(id);
      
      // This is correct - but candidate should move to hook
      setMessages(prev => prev.filter(m => m.id !== id));
    } catch (err) {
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
