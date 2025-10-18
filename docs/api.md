# ChatBot Builder API Documentation

## Overview

The ChatBot Builder application uses Supabase as its backend service for authentication and database operations. This documentation covers the API endpoints and database interactions used in the application.

## Authentication

The application uses Supabase Auth for user authentication:

### Sign Up
```javascript
const { data, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'securePassword123',
  options: {
    emailRedirectTo: 'http://localhost:8083/'
  }
});
```

### Sign In
```javascript
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'securePassword123'
});
```

### Sign Out
```javascript
const { error } = await supabase.auth.signOut();
```

## Database Operations

The application uses Supabase Database for storing chatbot configurations:

### Create Chatbot
```javascript
const { data, error } = await supabase
  .from('chatbots')
  .insert({
    user_id: 'user-uuid',
    name: 'My Chatbot',
    template_id: 'law',
    welcome_message: 'Hello! How can I help you today?',
    primary_color: '#b91c1c',
    is_active: true
  });
```

### Retrieve Chatbots
```javascript
const { data, error } = await supabase
  .from('chatbots')
  .select('*')
  .eq('user_id', 'user-uuid')
  .order('created_at', { ascending: false });
```

### Update Chatbot
```javascript
const { data, error } = await supabase
  .from('chatbots')
  .update({
    name: 'Updated Chatbot Name',
    welcome_message: 'New welcome message',
    primary_color: '#0000ff'
  })
  .eq('id', 'chatbot-uuid')
  .eq('user_id', 'user-uuid');
```

### Delete Chatbot
```javascript
const { data, error } = await supabase
  .from('chatbots')
  .delete()
  .eq('id', 'chatbot-uuid')
  .eq('user_id', 'user-uuid');
```

### Toggle Chatbot Status
```javascript
const { data, error } = await supabase
  .from('chatbots')
  .update({ is_active: false }) // or true
  .eq('id', 'chatbot-uuid')
  .eq('user_id', 'user-uuid');
```

## Database Schema

### chatbots Table
| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| user_id | UUID | Foreign key to auth.users |
| name | TEXT | Chatbot display name |
| template_id | TEXT | Industry template identifier |
| welcome_message | TEXT | Initial chatbot message |
| primary_color | TEXT | Hex color for styling |
| is_active | BOOLEAN | Whether chatbot is active |
| created_at | TIMESTAMP | Creation timestamp |
| updated_at | TIMESTAMP | Last update timestamp |

### profiles Table
| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| user_id | UUID | Foreign key to auth.users |
| display_name | TEXT | User's display name |
| avatar_url | TEXT | URL to user's avatar |
| created_at | TIMESTAMP | Creation timestamp |
| updated_at | TIMESTAMP | Last update timestamp |

### user_roles Table
| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| user_id | UUID | Foreign key to auth.users |
| role | app_role ENUM | User role (admin, moderator, user) |
| created_at | TIMESTAMP | Creation timestamp |

## Row Level Security (RLS)

The application implements Row Level Security to ensure users can only access their own data:

### chatbots Policies
- Users can view own chatbots
- Users can create own chatbots
- Users can update own chatbots
- Users can delete own chatbots

### profiles Policies
- Users can view all profiles
- Users can update own profile
- Users can insert own profile

### user_roles Policies
- Users can view own roles

## Deployment Code Generation

The application generates deployment code for each chatbot:

```html
<!-- Add this to your website -->
<script src="https://chatbot.ai/embed.js"></script>
<script>
  ChatBot.init({
    botId: "chatbot-name",
    position: "bottom-right"
  });
</script>
```

## Error Handling

All Supabase operations include proper error handling:

```javascript
const { data, error } = await supabase.operation();

if (error) {
  // Handle error appropriately
  console.error('Operation failed:', error.message);
  // Show user-friendly error message
}
```

## Real-time Updates

The application uses Supabase real-time features for instant updates:

```javascript
const { data: { subscription } } = supabase.auth.onAuthStateChange(
  (event, session) => {
    // Handle auth state changes
  }
);
```

## Best Practices

1. Always verify user authentication before database operations
2. Use RLS to protect user data
3. Handle errors gracefully with user-friendly messages
4. Implement proper loading states for async operations
5. Use TypeScript for type safety
6. Follow React hooks best practices
7. Clean up subscriptions to prevent memory leaks