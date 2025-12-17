# React Technical Interview - Chat Application

Welcome to the React technical interview! This project is a simple chat application with some intentional bugs and areas for improvement. Your task is to identify and fix issues, then implement a new feature.

---

## Getting Started

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`

---

## Project Structure

```
src/
├── components/
│   ├── ChatWindow.tsx      # Main chat container
│   ├── MessageList.tsx     # Renders list of messages
│   ├── MessageItem.tsx     # Individual message display
│   ├── MessageInput.tsx    # Message input form
│   └── TypingIndicator.tsx # Typing animation
├── hooks/
│   └── useMessages.ts      # Custom hook (to be implemented)
├── services/
│   └── api.ts              # Mock API with simulated delays
├── types/
│   └── index.ts            # TypeScript interfaces
└── App.tsx                 # Main application component
```

---

## Interview Tasks

Complete the following tasks in order. Time estimates are provided as guidelines.

### Task 1: Fix Bugs in MessageList (10 minutes)

Open `src/components/MessageList.tsx`

**Issues to fix:**
- Console shows a warning about missing keys
- The key prop is not being used correctly
- Find and fix the key-related issues

**Hints:**
- Check the browser console for React warnings
- Think about what makes a good key in React

---

### Task 2: Fix useEffect Issues in App.tsx (10 minutes)

Open `src/App.tsx`

**Issues to fix:**
- The app makes infinite API calls (check Network tab)
- Error state is never set when fetching fails
- There is no cleanup for the async operation

**Hints:**
- What is the purpose of the dependency array in useEffect?
- How do you handle cleanup for async operations?

---

### Task 3: Extract Custom Hook (15 minutes)

Open `src/App.tsx` and `src/hooks/useMessages.ts`

**Task:**
Extract all message-related state and logic from `App.tsx` into the `useMessages` custom hook.

**Requirements:**
- Move `messages`, `isLoading`, `error`, and `isTyping` state
- Move `handleSendMessage` and `handleDeleteMessage` functions
- Hook should return: `{ messages, isLoading, error, isTyping, addMessage, deleteMessage }`
- Update `App.tsx` to use the new hook

---

### Task 4: Implement Delete Feature (15 minutes)

Open `src/components/MessageItem.tsx`

**Task:**
Add a delete button to messages that allows users to delete their own messages.

**Requirements:**
- Add a delete button (use X or a trash icon)
- Only show the button on the user's own messages (not support agent messages)
- Call the `onDelete` prop when clicked
- The button should appear on hover (CSS is already provided)

**Hints:**
- Check `isOwnMessage` variable already in the component
- Use the CSS class `delete-button` for styling

---

## Bonus Discussion Questions

If time permits, be prepared to discuss:

1. Why is using array index as a key problematic?
2. What would happen if we forgot the cleanup in useEffect?
3. What are the benefits of extracting logic into custom hooks?
4. How would you add optimistic updates to the delete feature?

---

## Notes

- The API simulates network delays (500-1000ms)
- Mock data resets when you refresh the page
- Focus on clean, readable code
- Ask questions if anything is unclear

Good luck!
