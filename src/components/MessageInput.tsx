interface MessageInputProps {
  onSendMessage: (text: string) => void;
}

function MessageInput({ onSendMessage }: MessageInputProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const input = document.getElementById('message-input') as HTMLInputElement;
    const text = input.value;
    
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
