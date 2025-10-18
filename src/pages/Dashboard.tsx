import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Plus, Edit, Trash2, Play, Pause, BarChart3, Search } from "lucide-react";
import type { Database } from "@/integrations/supabase/types";
import { Input } from "@/components/ui/input";
import { getChatbotStats, formatDate } from "@/lib/chatbotUtils";

type Chatbot = Database["public"]["Tables"]["chatbots"]["Row"];

const Dashboard = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [chatbots, setChatbots] = useState<Chatbot[]>([]);
  const [filteredChatbots, setFilteredChatbots] = useState<Chatbot[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  
  const stats = getChatbotStats(chatbots);

  const fetchChatbots = useCallback(async () => {
    if (!user) return;
    
    setIsLoading(true);
    const { data, error } = await supabase
      .from("chatbots")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      toast({
        title: "Error",
        description: "Failed to fetch chatbots.",
        variant: "destructive",
      });
    } else {
      setChatbots(data || []);
      setFilteredChatbots(data || []);
    }
    setIsLoading(false);
  }, [user, toast]);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) {
      fetchChatbots();
    }
  }, [user, fetchChatbots]);

  useEffect(() => {
    // Filter chatbots based on search term
    if (!searchTerm) {
      setFilteredChatbots(chatbots);
    } else {
      const filtered = chatbots.filter(chatbot => 
        chatbot.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        chatbot.template_id.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredChatbots(filtered);
    }
  }, [searchTerm, chatbots]);

  const handleDeleteChatbot = async (id: string) => {
    const { error } = await supabase
      .from("chatbots")
      .delete()
      .eq("id", id);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to delete chatbot.",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Success",
        description: "Chatbot deleted successfully.",
      });
      fetchChatbots(); // Refresh the list
    }
  };

  const handleToggleActive = async (chatbot: Chatbot) => {
    const { error } = await supabase
      .from("chatbots")
      .update({ is_active: !chatbot.is_active })
      .eq("id", chatbot.id);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to update chatbot status.",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Success",
        description: `Chatbot ${!chatbot.is_active ? "activated" : "deactivated"} successfully.`,
      });
      fetchChatbots(); // Refresh the list
    }
  };

  if (loading || isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        Loading your chatbots...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h2 className="text-xl font-bold">My Chatbots</h2>
          <div className="flex gap-2">
            <Button onClick={() => navigate("/")}>
              <Plus className="w-4 h-4 mr-2" />
              Create New
            </Button>
          </div>
        </div>
      </header>

      {/* Search and Filters */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search chatbots..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              All Templates
            </Button>
            <Button variant="outline" size="sm">
              <BarChart3 className="w-4 h-4 mr-2" />
              Analytics
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="p-4">
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-lg">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Chatbots</p>
                <p className="text-2xl font-bold">{stats.total}</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center gap-4">
              <div className="bg-green-500/10 p-3 rounded-lg">
                <Play className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Chatbots</p>
                <p className="text-2xl font-bold">{stats.active}</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center gap-4">
              <div className="bg-muted p-3 rounded-lg">
                <Pause className="w-6 h-6 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Inactive Chatbots</p>
                <p className="text-2xl font-bold">{stats.inactive}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Chatbots Grid */}
        {filteredChatbots.length === 0 ? (
          <div className="text-center py-12">
            <h3 className="text-2xl font-semibold mb-4">
              {searchTerm ? "No chatbots found" : "No chatbots yet"}
            </h3>
            <p className="text-muted-foreground mb-6">
              {searchTerm 
                ? "Try adjusting your search term" 
                : "Create your first chatbot to get started"}
            </p>
            <Button onClick={() => navigate("/")}>
              <Plus className="w-4 h-4 mr-2" />
              Create Chatbot
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredChatbots.map((chatbot) => (
              <Card key={chatbot.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-semibold">{chatbot.name}</h3>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => navigate(`/edit/${chatbot.id}`)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteChatbot(chatbot.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {chatbot.welcome_message}
                </p>
                
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: chatbot.primary_color }}
                    />
                    <span className="text-xs capitalize">{chatbot.template_id}</span>
                  </div>
                  
                  <span className="text-xs text-muted-foreground">
                    {formatDate(chatbot.created_at)}
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleToggleActive(chatbot)}
                  >
                    {chatbot.is_active ? (
                      <>
                        <Pause className="w-4 h-4 mr-2" />
                        Deactivate
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Activate
                      </>
                    )}
                  </Button>
                  
                  <Button 
                    size="sm" 
                    variant="ghost"
                    onClick={() => navigate(`/edit/${chatbot.id}`)}
                  >
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View Analytics
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;