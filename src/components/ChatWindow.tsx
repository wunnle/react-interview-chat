import type { Message } from '../types';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import TypingIndicator from './TypingIndicator';

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
  isTyping: boolean;
  onSendMessage: (text: string) => void;
  onDeleteMessage: (id: string) => void;
}

function ChatWindow({
  messages,
  isLoading,
  error,
  isTyping,
  onSendMessage,
  onDeleteMessage,
}: ChatWindowProps) {
  return (
    <div className="chat-window">
      <div className="chat-header">
        <h2>Support Chat</h2>
        <span className="status-indicator">Online</span>
      </div>

      <div className="chat-body">
        {isLoading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading messages...</p>
          </div>
        )}

        {error && (
          <div className="error-state">
            <p>Error: {error}</p>
          </div>
        )}

        {!isLoading && !error && (
          <>
            <MessageList 
              messages={messages} 
              onDeleteMessage={onDeleteMessage}
            />
            {isTyping && <TypingIndicator />}
          </>
        )}
      </div>

      <div className="chat-footer">
        <MessageInput onSendMessage={onSendMessage} />
      </div>
    </div>
  );
}

export default ChatWindow;

