import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";

interface ConfigPanelProps {
  botName: string;
  setBotName: (name: string) => void;
  welcomeMessage: string;
  setWelcomeMessage: (message: string) => void;
  primaryColor: string;
  setPrimaryColor: (color: string) => void;
}

const ConfigPanel = ({
  botName,
  setBotName,
  welcomeMessage,
  setWelcomeMessage,
  primaryColor,
  setPrimaryColor
}: ConfigPanelProps) => {
  return (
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
    </Card>
  );
};

export default ConfigPanel;
