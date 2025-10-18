import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home, Bot } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="bg-primary/10 p-6 rounded-full w-32 h-32 flex items-center justify-center mx-auto mb-6">
          <Bot className="w-16 h-16 text-primary" />
        </div>
        
        <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
        <p className="text-muted-foreground mb-8">
          The page you're looking for doesn't exist or has been moved. Let's get you back on track!
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild>
            <Link to="/">
              <Home className="w-4 h-4 mr-2" />
              Go Home
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/dashboard">
              My Chatbots
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;