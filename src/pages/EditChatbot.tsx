import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Copy, Check, Save, Bot } from "lucide-react";
import ChatbotPreview from "@/components/ChatbotPreview";
import type { Database } from "@/integrations/supabase/types";

type Chatbot = Database["public"]["Tables"]["chatbots"]["Row"];

const EditChatbot = () => {
  const { id } = useParams();
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [chatbot, setChatbot] = useState<Chatbot | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  // Form state
  const [botName, setBotName] = useState("");
  const [welcomeMessage, setWelcomeMessage] = useState("");
  const [primaryColor, setPrimaryColor] = useState("#b91c1c");

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user && id) {
      fetchChatbot();
    }
  }, [user, id]);

  const fetchChatbot = async () => {
    if (!user || !id) return;
    
    const { data, error } = await supabase
      .from("chatbots")
      .select("*")
      .eq("id", id)
      .eq("user_id", user.id)
      .single();

    if (error) {
      toast({
        title: "Error",
        description: "Failed to fetch chatbot.",
        variant: "destructive",
      });
      navigate("/dashboard");
    } else {
      setChatbot(data);
      setBotName(data.name);
      setWelcomeMessage(data.welcome_message);
      setPrimaryColor(data.primary_color);
    }
    setIsLoading(false);
  };

  const handleSave = async () => {
    if (!user || !id || !chatbot) return;

    const { error } = await supabase
      .from("chatbots")
      .update({
        name: botName,
        welcome_message: welcomeMessage,
        primary_color: primaryColor,
      })
      .eq("id", id)
      .eq("user_id", user.id);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to save chatbot configuration.",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Success!",
        description: "Your chatbot configuration has been saved.",
      });
    }
  };

  const copyToClipboard = () => {
    const code = `<!-- Add this to your website -->
<script src="https://chatbot.ai/embed.js"></script>
<script>
  ChatBot.init({
    botId: "${botName.toLowerCase().replace(/\s+/g, '-')}",
    position: "bottom-right"
  });
</script>`;
    
    navigator.clipboard.writeText(code);
    setCopied(true);
    toast({
      title: "Copied!",
      description: "Deployment code copied to clipboard",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading || isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        Loading chatbot...
      </div>
    );
  }

  if (!chatbot) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        Chatbot not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold">Edit Chatbot: {chatbot.name}</h2>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => navigate("/dashboard")}>
              Back to Dashboard
            </Button>
            <Button onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {/* Configuration Panel */}
          <div className="space-y-6">
            <Card className="p-6 space-y-6 bg-card/60 backdrop-blur-sm border-border">
              <div>
                <h3 className="text-xl font-semibold mb-4">Customize Your Bot</h3>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="botName">Bot Name</Label>
                <Input
                  id="botName"
                  value={botName}
                  onChange={(e) => setBotName(e.target.value)}
                  placeholder="Enter bot name..."
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="welcomeMessage">Welcome Message</Label>
                <Textarea
                  id="welcomeMessage"
                  value={welcomeMessage}
                  onChange={(e) => setWelcomeMessage(e.target.value)}
                  placeholder="Enter welcome message..."
                  rows={4}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="primaryColor">Primary Color</Label>
                <div className="flex gap-2">
                  <Input
                    id="primaryColor"
                    type="color"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="w-20 h-10 cursor-pointer"
                  />
                  <Input
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    placeholder="#000000"
                  />
                </div>
              </div>
              
              <div className="pt-4">
                <Button onClick={handleSave} className="w-full">
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </Card>
            
            {/* Deployment Code */}
            <Card className="p-6 bg-card/60 backdrop-blur-sm border-border">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold">Deployment Code</h3>
                <Button onClick={copyToClipboard} variant="outline" size="sm">
                  {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
                  {copied ? 'Copied!' : 'Copy'}
                </Button>
              </div>
              <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
                <code>{`<!-- Add this to your website -->
<script src="https://chatbot.ai/embed.js"></script>
<script>
  ChatBot.init({
    botId: "${botName.toLowerCase().replace(/\s+/g, '-')}",
    position: "bottom-right"
  });
</script>`}</code>
              </pre>
              <div className="mt-4 text-sm text-muted-foreground">
                <p className="mb-2">To deploy your chatbot:</p>
                <ol className="list-decimal list-inside space-y-1">
                  <li>Copy the code above</li>
                  <li>Paste it just before the closing &lt;/body&gt; tag of your website</li>
                  <li>Save and refresh your website</li>
                </ol>
              </div>
            </Card>
          </div>
          
          {/* Preview Panel */}
          <div>
            <ChatbotPreview
              botName={botName}
              welcomeMessage={welcomeMessage}
              primaryColor={primaryColor}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default EditChatbot;