# ChatBot Builder

Create, customize, and deploy AI-powered chatbots for your business in minutes. No coding required.

## Features

- **Industry Templates**: Pre-built templates for law firms, real estate, news sites, and social media platforms
- **Real-time Preview**: See changes to your chatbot instantly as you customize it
- **Easy Deployment**: One-click copy deployment code to add your chatbot to any website
- **Chatbot Management**: Dashboard to manage all your chatbots in one place
- **Customization Options**: Personalize your chatbot's name, welcome message, and color scheme

## Getting Started

### Prerequisites

- Node.js & npm installed

### Installation

```sh
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to the project directory
cd swift-bot-builder

# Install dependencies
npm install

# Start the development server
npm run dev
```

## Project Structure

```
src/
├── components/     # Reusable UI components
├── hooks/          # Custom React hooks
├── integrations/   # Third-party service integrations
├── lib/            # Utility functions
├── pages/          # Page components
└── App.tsx         # Main application component
```

## Technologies Used

- **Vite**: Fast build tool and development server
- **React**: Frontend library for building user interfaces
- **TypeScript**: Typed superset of JavaScript
- **Supabase**: Backend-as-a-Service for database and authentication
- **shadcn/ui**: Component library built on Tailwind CSS
- **Tailwind CSS**: Utility-first CSS framework

## Deployment

1. Create your chatbot using the builder interface
2. Customize the name, welcome message, and color scheme
3. Copy the deployment code from the "Deployment Code" section
4. Paste the code just before the closing `</body>` tag on your website
5. Your chatbot will appear on your site immediately

## Supabase Integration

This project uses Supabase for:
- User authentication (sign up, sign in, session management)
- Database storage for chatbot configurations
- Row Level Security (RLS) to ensure users can only access their own data

## Contributing

1. Fork the repository
2. Create a new branch for your feature
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Application Pages

### Home Page (`/`)
- Create new chatbots using industry templates
- Customize chatbot name, welcome message, and primary color
- Preview chatbot in real-time
- Copy deployment code for website integration

### Dashboard Page (`/dashboard`)
- View all created chatbots
- Search and filter chatbots
- Activate/deactivate chatbots
- Edit existing chatbots
- Delete chatbots

### Edit Chatbot Page (`/edit/:id`)
- Modify existing chatbot configurations
- Update name, welcome message, and color scheme
- Preview changes in real-time
- Copy updated deployment code

### Authentication Page (`/auth`)
- Sign up for a new account
- Sign in to existing account
- Secure user authentication with Supabase

## Database Schema

The application uses a Supabase PostgreSQL database with the following tables:

### `chatbots` Table
- `id`: UUID (Primary Key)
- `user_id`: UUID (Foreign Key to auth.users)
- `name`: TEXT (Chatbot name)
- `template_id`: TEXT (Industry template identifier)
- `welcome_message`: TEXT (Initial message when chat starts)
- `primary_color`: TEXT (Hex color code for chatbot styling)
- `is_active`: BOOLEAN (Whether chatbot is active)
- `created_at`: TIMESTAMP (Creation timestamp)
- `updated_at`: TIMESTAMP (Last update timestamp)

### `profiles` Table
- `id`: UUID (Primary Key)
- `user_id`: UUID (Foreign Key to auth.users)
- `display_name`: TEXT (User's display name)
- `avatar_url`: TEXT (URL to user's avatar image)
- `created_at`: TIMESTAMP (Creation timestamp)
- `updated_at`: TIMESTAMP (Last update timestamp)

### `user_roles` Table
- `id`: UUID (Primary Key)
- `user_id`: UUID (Foreign Key to auth.users)
- `role`: app_role ENUM (User role: admin, moderator, user)
- `created_at`: TIMESTAMP (Creation timestamp)