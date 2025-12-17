import type { Message } from '../types';
import MessageItem from './MessageItem';

interface MessageListProps {
  messages: Message[];
  onDeleteMessage: (id: string) => void;
}

function MessageList({ messages, onDeleteMessage }: MessageListProps) {
  // BUG #1: Using index as key instead of unique ID
  // BUG #2: Missing key prop entirely in some cases
  return (
    <div className="message-list">
      {messages.map((message, index) => (
        <div>
          <MessageItem
            key={index}
            message={message}
            onDelete={onDeleteMessage}
          />
        </div>
      ))}
    </div>
  );
}

export default MessageList;

