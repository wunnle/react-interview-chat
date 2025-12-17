import type { Message } from '../types';
import { CURRENT_USER_ID } from '../services/api';

interface MessageItemProps {
  message: Message;
  onDelete: (id: string) => void;
}

function MessageItem({ message, onDelete }: MessageItemProps) {
  const isOwnMessage = message.userId === CURRENT_USER_ID;
  
  const formatTime = (timestamp: number): string => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={`message-item ${isOwnMessage ? 'own-message' : 'other-message'}`}>
      <div className="message-header">
        <span className="message-author">{message.userName}</span>
        <span className="message-time">{formatTime(message.timestamp)}</span>
      </div>
      <div className="message-content">
        <p>{message.text}</p>
      </div>
    </div>
  );
}

export default MessageItem;
