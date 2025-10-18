import type { Database } from "@/integrations/supabase/types";

export type Chatbot = Database["public"]["Tables"]["chatbots"]["Row"];

export const validateChatbotConfig = (chatbot: Partial<Chatbot>): string[] => {
  const errors: string[] = [];
  
  if (!chatbot.name || chatbot.name.trim().length === 0) {
    errors.push("Chatbot name is required");
  }
  
  if (!chatbot.welcome_message || chatbot.welcome_message.trim().length === 0) {
    errors.push("Welcome message is required");
  }
  
  if (!chatbot.primary_color || !/^#[0-9A-F]{6}$/i.test(chatbot.primary_color)) {
    errors.push("Primary color must be a valid hex color code");
  }
  
  if (!chatbot.template_id || chatbot.template_id.trim().length === 0) {
    errors.push("Template selection is required");
  }
  
  return errors;
};

export const generateDeploymentCode = (botName: string): string => {
  const botId = botName.toLowerCase().replace(/\s+/g, '-');
  return `<!-- Add this to your website -->
<script src="https://chatbot.ai/embed.js"></script>
<script>
  ChatBot.init({
    botId: "${botId}",
    position: "bottom-right"
  });
</script>`;
};

export const formatTemplateId = (templateId: string): string => {
  return templateId
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

export const getChatbotStats = (chatbots: Chatbot[]) => {
  const total = chatbots.length;
  const active = chatbots.filter(c => c.is_active).length;
  const inactive = total - active;
  
  return {
    total,
    active,
    inactive
  };
};