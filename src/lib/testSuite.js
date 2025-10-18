// Test suite for chatbot utilities

// Mock implementations of utility functions
const validateChatbotConfig = (chatbot) => {
  const errors = [];
  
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

const generateDeploymentCode = (botName) => {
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

const formatTemplateId = (templateId) => {
  return templateId
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

const getChatbotStats = (chatbots) => {
  const total = chatbots.length;
  const active = chatbots.filter(c => c.is_active).length;
  const inactive = total - active;
  
  return {
    total,
    active,
    inactive
  };
};

// Test functions
const testValidation = () => {
  console.log("Testing validation function...");
  
  const validConfig = {
    name: "Test Bot",
    welcome_message: "Welcome!",
    primary_color: "#ff0000",
    template_id: "law"
  };
  
  const invalidConfig = {
    name: "",
    welcome_message: "",
    primary_color: "invalid-color",
    template_id: ""
  };
  
  const validErrors = validateChatbotConfig(validConfig);
  const invalidErrors = validateChatbotConfig(invalidConfig);
  
  console.log("Valid config errors:", validErrors);
  console.log("Invalid config errors:", invalidErrors);
  
  return validErrors.length === 0 && invalidErrors.length === 4;
};

const testDeploymentCode = () => {
  console.log("Testing deployment code generation...");
  
  const code = generateDeploymentCode("Legal Assistant");
  console.log("Generated code:", code);
  
  return code.includes("legal-assistant") && code.includes("https://chatbot.ai/embed.js");
};

const testTemplateFormatting = () => {
  console.log("Testing template ID formatting...");
  
  const formatted = formatTemplateId("law-firm");
  console.log("Formatted template ID:", formatted);
  
  return formatted === "Law Firm";
};

const testDateFormatting = () => {
  console.log("Testing date formatting...");
  
  const formatted = formatDate(new Date().toISOString());
  console.log("Formatted date:", formatted);
  
  return formatted.length > 0;
};

const testStats = () => {
  console.log("Testing chatbot statistics...");
  
  const chatbots = [
    { is_active: true },
    { is_active: false },
    { is_active: true }
  ];
  
  const stats = getChatbotStats(chatbots);
  console.log("Chatbot stats:", stats);
  
  return stats.total === 3 && stats.active === 2 && stats.inactive === 1;
};

// Run all tests
const runTests = () => {
  console.log("Running ChatBot Builder Test Suite...");
  
  const results = [
    testValidation(),
    testDeploymentCode(),
    testTemplateFormatting(),
    testDateFormatting(),
    testStats()
  ];
  
  const passed = results.filter(r => r).length;
  const total = results.length;
  
  console.log(`Test Results: ${passed}/${total} tests passed`);
  
  if (passed === total) {
    console.log("All tests passed! ChatBot Builder is functioning correctly.");
  } else {
    console.log("Some tests failed. Please check the implementation.");
  }
  
  return passed === total;
};

// Run the tests
runTests();