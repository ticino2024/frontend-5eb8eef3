# Blog Platform Frontend

A modern, full-featured blog platform built with React, TypeScript, and Tailwind CSS.

## Features

- 🔐 **User Authentication** - Secure login and signup with JWT tokens
- 📝 **Article Management** - Create, edit, delete, and publish articles with markdown support
- 💬 **Commenting System** - Add, edit, and delete comments on articles
- 🎨 **Modern UI** - Beautiful, responsive design with Tailwind CSS
- 🔄 **State Management** - Efficient state management with Zustand
- 📡 **API Integration** - Robust API calls with React Query and automatic caching
- ✅ **Form Validation** - Comprehensive form validation with React Hook Form and Zod
- 🧪 **Testing** - Unit tests with Jest and React Testing Library
- 🐳 **Docker Support** - Easy deployment with Docker and Docker Compose
- 📱 **Responsive Design** - Mobile-first approach for all screen sizes

## Tech Stack

- **React 18** - Latest React with hooks and concurrent features
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Zustand** - Lightweight state management
- **React Query** - Server state management and caching
- **React Hook Form** - Performant form handling
- **Zod** - TypeScript-first schema validation
- **React Markdown** - Markdown rendering
- **Axios** - HTTP client
- **date-fns** - Date utilities
- **Jest & React Testing Library** - Testing framework

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Backend API running (see backend repository)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd blog-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_APP_NAME=Blog Platform
```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Building for Production

Build the application:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Docker

### Build and run with Docker:

```bash
docker build -t blog-frontend .
docker run -p 3000:80 blog-frontend
```

### Using Docker Compose:

```bash
docker-compose up
```

This will start both the frontend and backend services (backend configuration required).

## Testing

Run tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

Generate coverage report:
```bash
npm run test:coverage
```

## Project Structure

```
src/
├── api/              # API client functions
├── components/       # React components
│   ├── articles/    # Article-related components
│   ├── auth/        # Authentication components
│   ├── comments/    # Comment components
│   ├── common/      # Common/shared components
│   ├── layout/      # Layout components
│   └── ui/          # Reusable UI components
├── config/          # Application configuration
├── hooks/           # Custom React hooks
├── lib/             # Third-party library configurations
├── pages/           # Page components
├── stores/          # Zustand stores
├── styles/          # Global styles
├── tests/           # Test setup and utilities
├── types/           # TypeScript type definitions
├── App.tsx          # Main application component
└── main.tsx         # Application entry point
```

## Key Components

### Authentication
- **Login/Signup** - User authentication forms with validation
- **ProtectedRoute** - Route guard for authenticated pages

### Articles
- **ArticleList** - Grid display of articles
- **ArticleCard** - Individual article preview
- **ArticleForm** - Create/edit article form with markdown support
- **ArticleDetail** - Full article view with comments

### Comments
- **CommentSection** - Complete commenting system
- **CommentForm** - Add/edit comment form
- **CommentList** - Display all comments
- **CommentItem** - Individual comment with edit/delete

### UI Components
- **Button** - Reusable button with variants and loading states
- **Input** - Form input with label and error handling
- **Textarea** - Multi-line text input
- **Card** - Container component
- **Spinner** - Loading indicator
- **ErrorMessage** - Error display component
- **EmptyState** - Empty state placeholder

## API Integration

The application integrates with a FastAPI backend. Configure the API base URL in the `.env` file.

### API Endpoints Used:
- `POST /auth/login` - User login
- `POST /auth/signup` - User registration
- `GET /auth/me` - Get current user
- `GET /articles` - List articles
- `POST /articles` - Create article
- `GET /articles/:id` - Get article
- `PUT /articles/:id` - Update article
- `DELETE /articles/:id` - Delete article
- `GET /articles/:id/comments` - Get comments
- `POST /articles/:id/comments` - Create comment
- `PUT /comments/:id` - Update comment
- `DELETE /comments/:id` - Delete comment

## State Management

### Zustand Store
- **authStore** - User authentication state and tokens

### React Query
- Automatic caching and refetching
- Optimistic updates
- Background synchronization
- Error handling

## Features in Detail

### Authentication
- JWT token-based authentication
- Persistent login with localStorage
- Automatic token injection in API calls
- Redirect on 401 responses

### Article Management
- Rich markdown editor
- Draft and published states
- Author-only editing
- Automatic excerpt generation
- Search and filtering

### Commenting
- Nested comment support (if backend supports)
- Edit and delete own comments
- Real-time updates
- User attribution

### Form Validation
- Schema-based validation with Zod
- Real-time error feedback
- Custom validation rules
- Type-safe form data

### Error Handling
- Global error boundary
- API error handling
- Toast notifications
- User-friendly error messages

## Best Practices

- **Component Organization** - Atomic design principles
- **Type Safety** - Full TypeScript coverage
- **Code Splitting** - Lazy loading for routes
- **Performance** - React Query caching and memoization
- **Accessibility** - Semantic HTML and ARIA labels
- **Responsive Design** - Mobile-first approach
- **Testing** - Comprehensive unit tests
- **Documentation** - Inline comments and README

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For issues and questions, please open an issue on GitHub.
