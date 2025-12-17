# Solutions Guide (For Interviewer Reference)

This document contains the expected solutions for each interview task. Use this as a reference when evaluating candidates.

---

## Task 1: Fix Bugs in MessageList

### Problem
The `MessageList` component has two key-related issues:
1. The outer `<div>` wrapper has no key
2. The inner `MessageItem` uses index as key instead of unique ID

### Original Code (Buggy)

```tsx
{messages.map((message, index) => (
  <div>
    <MessageItem
      key={index}
      message={message}
      onDelete={onDeleteMessage}
    />
  </div>
))}
```

### Expected Solution

```tsx
{messages.map((message) => (
  <MessageItem
    key={message.id}
    message={message}
    onDelete={onDeleteMessage}
  />
))}
```

### What to Look For
- Candidate identifies that the outer div needs a key OR removes it entirely
- Candidate changes from `index` to `message.id`
- Candidate can explain why index as key is problematic (reordering, deletion issues)

---

## Task 2: Fix useEffect Issues in App.tsx

### Problem
1. Missing dependency array causes infinite loop
2. Error is not being set in catch block
3. No cleanup for async operation (component might unmount during fetch)

### Original Code (Buggy)

```tsx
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
```

### Expected Solution

```tsx
useEffect(() => {
  let isMounted = true;
  
  setIsLoading(true);
  
  fetchMessages()
    .then((data) => {
      if (isMounted) {
        setMessages(data);
        setIsLoading(false);
      }
    })
    .catch((err) => {
      if (isMounted) {
        setError('Failed to load messages');
        setIsLoading(false);
      }
    });

  return () => {
    isMounted = false;
  };
}, []);
```

### Alternative Solution (using AbortController)

```tsx
useEffect(() => {
  const controller = new AbortController();
  
  setIsLoading(true);
  
  fetchMessages()
    .then((data) => {
      setMessages(data);
      setIsLoading(false);
    })
    .catch((err) => {
      if (!controller.signal.aborted) {
        setError('Failed to load messages');
        setIsLoading(false);
      }
    });

  return () => controller.abort();
}, []);
```

### What to Look For
- Candidate adds `[]` dependency array immediately
- Candidate sets error message in catch block
- Bonus: Candidate implements cleanup (isMounted flag or AbortController)

---

## Task 3: Extract Custom Hook

### Expected Solution for useMessages.ts

```tsx
import { useState, useEffect } from 'react';
import type { Message } from '../types';
import { fetchMessages, sendMessage, deleteMessage } from '../services/api';

export function useMessages() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    let isMounted = true;
    
    setIsLoading(true);
    
    fetchMessages()
      .then((data) => {
        if (isMounted) {
          setMessages(data);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setError('Failed to load messages');
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const addMessage = async (text: string) => {
    try {
      setIsTyping(true);
      const newMessage = await sendMessage(text);
      setMessages(prev => [...prev, newMessage]);
      setIsTyping(false);
    } catch (err) {
      setError('Failed to send message');
      setIsTyping(false);
    }
  };

  const removeMessage = async (id: string) => {
    try {
      await deleteMessage(id);
      setMessages(prev => prev.filter(m => m.id !== id));
    } catch (err) {
      setError('Failed to delete message');
    }
  };

  return {
    messages,
    isLoading,
    error,
    isTyping,
    addMessage,
    deleteMessage: removeMessage,
  };
}
```

### Expected Solution for App.tsx (after refactor)

```tsx
import { useMessages } from './hooks/useMessages';
import ChatWindow from './components/ChatWindow';
import './App.css';

function App() {
  const { messages, isLoading, error, isTyping, addMessage, deleteMessage } = useMessages();

  return (
    <div className="app">
      <ChatWindow
        messages={messages}
        isLoading={isLoading}
        error={error}
        isTyping={isTyping}
        onSendMessage={addMessage}
        onDeleteMessage={deleteMessage}
      />
    </div>
  );
}

export default App;
```

### What to Look For
- Clean separation of concerns
- All state moved to hook
- Functions properly encapsulated
- Correct return type
- Fixed the state mutation bug (using `[...prev, newMessage]` instead of `push`)

---

## Task 4: Implement Delete Feature

### Expected Solution for MessageItem.tsx

```tsx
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

  const handleDelete = () => {
    onDelete(message.id);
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
      {isOwnMessage && (
        <button className="delete-button" onClick={handleDelete}>
          X
        </button>
      )}
    </div>
  );
}

export default MessageItem;
```

### What to Look For
- Correct conditional rendering using `isOwnMessage`
- Proper event handler that calls `onDelete` with message ID
- Clean code structure

---

## Scoring Rubric

| Task | Max Points | Criteria |
|------|------------|----------|
| Task 1 | 15 | Correct key usage (10), Explanation of why (5) |
| Task 2 | 20 | Dependency array (5), Error handling (5), Cleanup (10) |
| Task 3 | 30 | Clean extraction (15), Fixed mutation bug (10), Proper return type (5) |
| Task 4 | 15 | Working delete (10), Conditional render (5) |
| Code Quality | 10 | Clean, readable, follows conventions |
| Communication | 10 | Explains thinking, asks good questions |

**Total: 100 points**

### Rating Scale
- 90-100: Excellent - Strong hire
- 75-89: Good - Hire
- 60-74: Acceptable - Consider with reservations
- Below 60: Needs improvement - Do not hire

---

## Common Mistakes to Watch For

1. **Task 1**: Candidate leaves the wrapper div and just adds key to it (partial fix)
2. **Task 2**: Candidate forgets cleanup or does not understand why it is needed
3. **Task 3**: Candidate copies code without fixing the mutation bug
4. **Task 4**: Candidate forgets to use conditional rendering

---

## Discussion Question Answers

**Q: Why is using array index as a key problematic?**
A: When items are reordered, added, or removed, React uses keys to determine which items changed. Index-based keys cause React to re-render items incorrectly because the key does not follow the data. This can lead to bugs with component state and poor performance.

**Q: What would happen if we forgot the cleanup in useEffect?**
A: If the component unmounts while the fetch is in progress, calling setState on an unmounted component would cause a memory leak warning and potentially unexpected behavior.

**Q: What are the benefits of extracting logic into custom hooks?**
A: Reusability, separation of concerns, easier testing, cleaner components, and the ability to compose multiple hooks together.

**Q: How would you add optimistic updates to the delete feature?**
A: Remove the message from state immediately before the API call, then restore it if the API call fails. This provides instant UI feedback.

