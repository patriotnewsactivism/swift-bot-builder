import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface Message {
  id: number;
  text: string;
  sender: 'bot' | 'user';
}

interface ChatbotPreviewProps {
  botName: string;
  welcomeMessage: string;
  primaryColor: string;
}

const ChatbotPreview = ({ botName, welcomeMessage, primaryColor }: ChatbotPreviewProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    setMessages([
      { id: 1, text: welcomeMessage, sender: 'bot' }
    ]);
  }, [welcomeMessage]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const newMessage: Message = {
      id: messages.length + 1,
      text: input,
      sender: 'user'
    };
    
    setMessages([...messages, newMessage]);
    setInput("");
    
    // Simulate bot response
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        text: "Thanks for your message! I'm here to help you.",
        sender: 'bot'
      }]);
    }, 1000);
  };

  return (
    <Card className="w-full h-[600px] flex flex-col bg-background/95 backdrop-blur-sm border-border">
      <div 
        className="p-4 rounded-t-lg text-white font-semibold"
        style={{ background: primaryColor }}
      >
        {botName}
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[70%] p-3 rounded-2xl animate-fade-in ${
                message.sender === 'bot'
                  ? 'bg-muted text-foreground'
                  : 'text-white'
              }`}
              style={message.sender === 'user' ? { backgroundColor: primaryColor } : {}}
            >
              {message.text}
            </div>
          </div>
        ))}
      </div>
      
      <div className="p-4 border-t border-border">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..."
            className="flex-1"
          />
          <Button onClick={handleSend} size="icon">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default ChatbotPreview;
