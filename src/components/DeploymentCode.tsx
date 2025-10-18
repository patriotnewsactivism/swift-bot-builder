import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/components/ui/use-toast";

interface DeploymentCodeProps {
  botName: string;
}

const DeploymentCode = ({ botName }: DeploymentCodeProps) => {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const code = `<!-- Add this to your website -->
<script src="https://chatbot.ai/embed.js"></script>
<script>
  ChatBot.init({
    botId: "${botName.toLowerCase().replace(/\s+/g, '-')}",
    position: "bottom-right"
  });
</script>`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    toast({
      title: "Copied!",
      description: "Deployment code copied to clipboard",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="p-6 bg-card/60 backdrop-blur-sm border-border">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold">Deployment Code</h3>
        <Button onClick={copyToClipboard} variant="outline" size="sm">
          {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
          {copied ? 'Copied!' : 'Copy'}
        </Button>
      </div>
      <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
        <code>{code}</code>
      </pre>
    </Card>
  );
};

export default DeploymentCode;
