import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sparkles, Scale, Home, Newspaper, MessageCircle, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import TemplateCard from "@/components/TemplateCard";
import ChatbotPreview from "@/components/ChatbotPreview";
import ConfigPanel from "@/components/ConfigPanel";
import DeploymentCode from "@/components/DeploymentCode";
import heroImage from "@/assets/hero-bg.jpg";

const templates = [
  {
    id: 'law',
    icon: Scale,
    title: 'Law Firm',
    description: 'Client intake, case inquiries, and legal consultations',
    defaultName: 'Legal Assistant',
    defaultMessage: 'Hello! I can help you with legal inquiries. How may I assist you today?'
  },
  {
    id: 'realestate',
    icon: Home,
    title: 'Real Estate',
    description: 'Property listings, viewing schedules, and buyer questions',
    defaultName: 'Property Guide',
    defaultMessage: 'Welcome! Looking for your dream home? I\'m here to help you find the perfect property.'
  },
  {
    id: 'news',
    icon: Newspaper,
    title: 'News Site',
    description: 'Article recommendations, subscriptions, and reader engagement',
    defaultName: 'News Assistant',
    defaultMessage: 'Stay informed! I can help you discover the latest news and articles.'
  },
  {
    id: 'social',
    icon: MessageCircle,
    title: 'Social Media',
    description: 'User support, content moderation, and community engagement',
    defaultName: 'Community Helper',
    defaultMessage: 'Hi there! I\'m here to help you navigate our community and answer your questions.'
  }
];

const Index = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedTemplate, setSelectedTemplate] = useState(templates[0]);
  const [botName, setBotName] = useState(templates[0].defaultName);
  const [welcomeMessage, setWelcomeMessage] = useState(templates[0].defaultMessage);
  const [primaryColor, setPrimaryColor] = useState('#b91c1c');

  useEffect(() => {
    if (!loading && !user) {
      navigate('/auth');
    }
  }, [user, loading, navigate]);

  const handleTemplateSelect = (template: typeof templates[0]) => {
    setSelectedTemplate(template);
    setBotName(template.defaultName);
    setWelcomeMessage(template.defaultMessage);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    toast({
      title: 'Signed out',
      description: 'You have been signed out successfully.',
    });
    navigate('/auth');
  };

  const handleSaveChatbot = async () => {
    if (!user) return;

    const { error } = await supabase.from('chatbots').insert({
      user_id: user.id,
      name: botName,
      template_id: selectedTemplate.id,
      welcome_message: welcomeMessage,
      primary_color: primaryColor,
    });

    if (error) {
      toast({
        title: 'Error',
        description: 'Failed to save chatbot configuration.',
        variant: 'destructive',
      });
    } else {
      toast({
        title: 'Success!',
        description: 'Your chatbot configuration has been saved.',
      });
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-background flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header with Sign Out */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h2 className="text-xl font-bold">Chatbot Builder</h2>
          <Button variant="outline" onClick={handleSignOut}>
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/20" />
        
        <div className="relative container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">AI-Powered Chatbot Builder</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Build Intelligent Chatbots in Minutes
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Create, customize, and deploy AI-powered chatbots for your business. No coding required.
            </p>
            
            <div className="flex gap-4 justify-center">
              <Button size="lg" onClick={handleSaveChatbot}>
                Save Configuration
              </Button>
              <Button size="lg" variant="outline">
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Templates Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Choose Your Industry</h2>
          <p className="text-muted-foreground">Select a template tailored to your business needs</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {templates.map((template) => (
            <TemplateCard
              key={template.id}
              icon={template.icon}
              title={template.title}
              description={template.description}
              isSelected={selectedTemplate.id === template.id}
              onSelect={() => handleTemplateSelect(template)}
            />
          ))}
        </div>
      </section>

      {/* Builder Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Customize Your Chatbot</h2>
          <p className="text-muted-foreground">Configure and preview your chatbot in real-time</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          <div className="space-y-6">
            <ConfigPanel
              botName={botName}
              setBotName={setBotName}
              welcomeMessage={welcomeMessage}
              setWelcomeMessage={setWelcomeMessage}
              primaryColor={primaryColor}
              setPrimaryColor={setPrimaryColor}
            />
            
            <DeploymentCode botName={botName} />
          </div>
          
          <div>
            <ChatbotPreview
              botName={botName}
              welcomeMessage={welcomeMessage}
              primaryColor={primaryColor}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-6 p-12 rounded-2xl bg-gradient-to-br from-primary/10 via-background to-secondary/10 border border-primary/20">
          <h2 className="text-3xl md:text-5xl font-bold">Ready to Transform Your Business?</h2>
          <p className="text-xl text-muted-foreground">
            Join thousands of businesses using AI chatbots to automate customer engagement
          </p>
          <Button size="lg" onClick={handleSaveChatbot}>
            Save Your Chatbot
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
