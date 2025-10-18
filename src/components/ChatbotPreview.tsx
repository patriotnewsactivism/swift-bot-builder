import { useState, useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Send, X, MessageSquare } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface Message {
  id: number;
  text: string;
  sender: 'bot' | 'user';
  timestamp: Date;
}

interface ChatbotPreviewProps {
  botName: string;
  welcomeMessage: string;
  primaryColor: string;
}

const ChatbotPreview = ({ botName, welcomeMessage, primaryColor }: ChatbotPreviewProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([
      { 
        id: 1, 
        text: welcomeMessage, 
        sender: 'bot',
        timestamp: new Date()
      }
    ]);
  }, [welcomeMessage]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSend = () => {
    if (!input.trim()) return;
    
    const newMessage: Message = {
      id: messages.length + 1,
      text: input,
      sender: 'user',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, newMessage]);
    setInput("");

    // Simulate bot response with more realistic messages
    setTimeout(() => {
      const botResponses = [
        "I understand your question. Let me help you with that.",
        "Thanks for reaching out! Based on your inquiry, I can provide the following information.",
        "That's a great question! Here's what I can tell you about that topic.",
        "I've received your message. Let me check our resources to provide you with the best answer.",
        "I'm here to assist you. Based on my knowledge, here's what I recommend.",
        "I appreciate your interest! Here's some information that might be helpful."
      ];
      
      const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
      
      setMessages(prev => [...prev, {
        id: prev.length + 1,
        text: randomResponse,
        sender: 'bot',
        timestamp: new Date()
      }]);
    }, 1000);
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  // If chat is closed, show a floating button
  if (!isOpen) {
    return (
      <div className="flex flex-col items-center">
        <div className="mb-4 text-center">
          <h3 className="text-xl font-semibold">Chatbot Preview</h3>
          <p className="text-muted-foreground">Click the button below to interact with your chatbot</p>
        </div>
        
        <Button 
          onClick={toggleChat}
          className="rounded-full w-16 h-16 shadow-lg hover:shadow-xl transition-shadow"
          style={{ backgroundColor: primaryColor }}
        >
          <MessageSquare className="w-8 h-8 text-white" />
        </Button>
      </div>
    );
  }

  return (
    <Card className="w-full h-[600px] flex flex-col bg-background/95 backdrop-blur-sm border-border">
      {/* Chat Header */}
      <div 
        className="p-4 rounded-t-lg text-white font-semibold flex justify-between items-center"
        style={{ background: primaryColor }}
      >
        <span>{botName}</span>
        <Button 
          variant="ghost" 
          size="icon"
          className="text-white hover:text-white hover:bg-white/20"
          onClick={toggleChat}
        >
          <X className="w-5 h-5" />
        </Button>
      </div>
      
      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] p-3 rounded-2xl animate-fade-in ${
                message.sender === 'bot'
                  ? 'bg-muted text-foreground'
                  : 'text-white'
              }`}
              style={message.sender === 'user' ? { backgroundColor: primaryColor } : {}}
            >
              {message.text}
              <div className={`text-xs mt-1 ${message.sender === 'bot' ? 'text-muted-foreground' : 'text-white/80'}`}>
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      
      {/* Input Area */}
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