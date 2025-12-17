interface MessageInputProps {
  onSendMessage: (text: string) => void;
}

function MessageInput({ onSendMessage }: MessageInputProps) {
  // BUG #1: Using uncontrolled input - should use useState
  // BUG #2: No form validation - empty messages can be sent
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // BUG: Accessing DOM directly instead of using React state
    const input = document.getElementById('message-input') as HTMLInputElement;
    const text = input.value;
    
    // BUG: No validation - empty messages are allowed
    onSendMessage(text);
    input.value = '';
  };

  return (
    <form className="message-input-form" onSubmit={handleSubmit}>
      <input
        id="message-input"
        type="text"
        placeholder="Type your message..."
        className="message-input"
      />
      <button type="submit" className="send-button">
        Send
      </button>
    </form>
  );
}

export default MessageInput;

