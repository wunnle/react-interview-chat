import type { Message } from '../types';

// Simulated network delay (500-1000ms)
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const randomDelay = () => delay(500 + Math.random() * 500);

// Mock data - initial messages
const mockMessages: Message[] = [
  {
    id: '1',
    text: 'Hey there! Welcome to the chat.',
    userId: 'user-2',
    userName: 'Support Agent',
    timestamp: Date.now() - 300000,
  },
  {
    id: '2',
    text: 'Hi! I have a question about my order.',
    userId: 'user-1',
    userName: 'You',
    timestamp: Date.now() - 240000,
  },
  {
    id: '3',
    text: 'Sure, I would be happy to help! What is your order number?',
    userId: 'user-2',
    userName: 'Support Agent',
    timestamp: Date.now() - 180000,
  },
  {
    id: '4',
    text: 'It is ORDER-12345. The tracking has not updated in 3 days.',
    userId: 'user-1',
    userName: 'You',
    timestamp: Date.now() - 120000,
  },
  {
    id: '5',
    text: 'Let me check that for you. One moment please...',
    userId: 'user-2',
    userName: 'Support Agent',
    timestamp: Date.now() - 60000,
  },
];

// In-memory storage (simulates database)
const messages = [...mockMessages];

/**
 * Fetches all messages from the "server"
 * Simulates network delay
 */
export async function fetchMessages(): Promise<Message[]> {
  await randomDelay();
  return [...messages];
}

/**
 * Sends a new message to the "server"
 * Returns the created message with server-generated ID
 */
export async function sendMessage(text: string): Promise<Message> {
  await randomDelay();
  
  const newMessage: Message = {
    id: `msg-${Date.now()}`,
    text,
    userId: 'user-1',
    userName: 'You',
    timestamp: Date.now(),
  };
  
  messages.push(newMessage);
  return newMessage;
}

/**
 * Deletes a message by ID
 * Returns true if successful
 */
export async function deleteMessage(id: string): Promise<boolean> {
  await randomDelay();
  
  const index = messages.findIndex(m => m.id === id);
  if (index !== -1) {
    messages.splice(index, 1);
    return true;
  }
  return false;
}

/**
 * Current user ID (for determining which messages belong to "you")
 */
export const CURRENT_USER_ID = 'user-1';

