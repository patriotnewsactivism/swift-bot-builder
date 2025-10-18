import { validateChatbotConfig, generateDeploymentCode, formatTemplateId, formatDate, getChatbotStats } from "./chatbotUtils";

// Test suite for chatbot utilities
export const runTests = () => {
  console.log("Running ChatBot Builder Test Suite...");
  
  // Test validation function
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
  
  // Test deployment code generation
  const testDeploymentCode = () => {
    console.log("Testing deployment code generation...");
    
    const code = generateDeploymentCode("Legal Assistant");
    console.log("Generated code:", code);
    
    return code.includes("legal-assistant") && code.includes("https://chatbot.ai/embed.js");
  };
  
  // Test template ID formatting
  const testTemplateFormatting = () => {
    console.log("Testing template ID formatting...");
    
    const formatted = formatTemplateId("law-firm");
    console.log("Formatted template ID:", formatted);
    
    return formatted === "Law Firm";
  };
  
  // Test date formatting
  const testDateFormatting = () => {
    console.log("Testing date formatting...");
    
    const formatted = formatDate(new Date().toISOString());
    console.log("Formatted date:", formatted);
    
    return formatted.length > 0;
  };
  
  // Test chatbot statistics
  const testStats = () => {
    console.log("Testing chatbot statistics...");
    
    const chatbots = [
      { is_active: true },
      { is_active: false },
      { is_active: true }
    ] as any;
    
    const stats = getChatbotStats(chatbots);
    console.log("Chatbot stats:", stats);
    
    return stats.total === 3 && stats.active === 2 && stats.inactive === 1;
  };
  
  // Run all tests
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

export default runTests;