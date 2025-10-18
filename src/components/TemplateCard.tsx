import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LucideIcon } from "lucide-react";

interface TemplateCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  isSelected: boolean;
  onSelect: () => void;
}

const TemplateCard = ({ icon: Icon, title, description, isSelected, onSelect }: TemplateCardProps) => {
  return (
    <Card 
      className={`p-6 cursor-pointer transition-all hover:scale-105 ${
        isSelected 
          ? 'border-primary bg-card/60 shadow-[0_0_30px_hsl(var(--primary)/0.3)]' 
          : 'border-border bg-card/40 hover:border-primary/50'
      }`}
      onClick={onSelect}
    >
      <div className="flex flex-col items-center text-center space-y-4">
        <div className={`p-4 rounded-xl ${isSelected ? 'bg-primary/20' : 'bg-muted'}`}>
          <Icon className={`w-8 h-8 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
        </div>
        <div>
          <h3 className="font-semibold text-lg mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <Button 
          variant={isSelected ? "default" : "outline"}
          className={isSelected ? 'w-full' : 'w-full'}
        >
          {isSelected ? 'Selected' : 'Select'}
        </Button>
      </div>
    </Card>
  );
};

export default TemplateCard;
