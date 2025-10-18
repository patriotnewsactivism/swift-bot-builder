# ChatBot Builder User Guide

## Getting Started

Welcome to ChatBot Builder! This guide will help you create, customize, and deploy AI-powered chatbots for your business without any coding required.

### Creating an Account

1. Navigate to the authentication page (`/auth`)
2. Choose "Sign Up" to create a new account
3. Enter your email address and a secure password
4. Check your email for a confirmation message
5. Click the confirmation link to activate your account

### Signing In

1. Navigate to the authentication page (`/auth`)
2. Choose "Sign In"
3. Enter your email and password
4. You'll be redirected to the main dashboard

## Creating Your First Chatbot

### Step 1: Choose a Template

When you first access the application, you'll see four industry-specific templates:

1. **Law Firm** - For client intake, case inquiries, and legal consultations
2. **Real Estate** - For property listings, viewing schedules, and buyer questions
3. **News Site** - For article recommendations, subscriptions, and reader engagement
4. **Social Media** - For user support, content moderation, and community engagement

Click on the template that best matches your business needs.

### Step 2: Customize Your Chatbot

After selecting a template, you can customize your chatbot:

1. **Bot Name** - Give your chatbot a unique name
2. **Welcome Message** - Set the initial message users will see
3. **Primary Color** - Choose a color scheme that matches your brand

As you make changes, you'll see a real-time preview of your chatbot on the right side of the screen.

### Step 3: Save Your Chatbot

Click the "Save Configuration" button to save your chatbot. You'll be redirected to your dashboard where you can see all your chatbots.

## Managing Your Chatbots

### Accessing the Dashboard

Navigate to `/dashboard` to view all your chatbots. The dashboard shows:

- Total number of chatbots created
- Active chatbots count
- Inactive chatbots count

### Searching Chatbots

Use the search bar to find specific chatbots by name or template type.

### Editing a Chatbot

1. Click the edit icon (pencil) on any chatbot card
2. Make your desired changes in the edit interface
3. Click "Save Changes" to update your chatbot

### Activating/Deactivating Chatbots

Toggle the active status of your chatbots using the "Activate" or "Deactivate" buttons. Inactive chatbots won't appear on your website.

### Deleting Chatbots

Click the trash icon to permanently delete a chatbot. You'll receive a confirmation message when the deletion is successful.

## Deploying Your Chatbot

### Getting Deployment Code

1. Navigate to the edit page for any chatbot
2. Find the "Deployment Code" section
3. Click "Copy" to copy the code to your clipboard

### Adding to Your Website

1. Copy the deployment code
2. Paste it just before the closing `</body>` tag on your website
3. Save your website files
4. Refresh your website to see the chatbot in action

### Example Deployment Code

```html
<!-- Add this to your website -->
<script src="https://chatbot.ai/embed.js"></script>
<script>
  ChatBot.init({
    botId: "legal-assistant",
    position: "bottom-right"
  });
</script>
```

## Best Practices

### Naming Your Chatbot

Choose a name that clearly identifies the chatbot's purpose to your users.

### Crafting Welcome Messages

Create welcoming, helpful messages that guide users on how to interact with your chatbot.

### Color Selection

Select colors that complement your website's design for a seamless user experience.

### Testing Your Chatbot

Before deploying to production, test your chatbot thoroughly using the preview feature.

## Troubleshooting

### Chatbot Not Appearing

If your chatbot doesn't appear on your website:

1. Verify the deployment code was pasted correctly
2. Check that it's placed before the closing `</body>` tag
3. Ensure there are no JavaScript errors in the browser console

### Authentication Issues

If you're having trouble signing in:

1. Verify your email and password
2. Check your email for account confirmation
3. Reset your password if needed

### Chatbot Performance

If your chatbot is slow to respond:

1. Check your internet connection
2. Verify the chatbot service is operational
3. Contact support if issues persist

## Support

For additional help, contact our support team or refer to the API documentation for technical details.