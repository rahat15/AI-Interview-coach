# AI Interview Coach - Development Guide

This guide provides comprehensive information for developing and contributing to the AI Interview Coach platform.

## 🏗 Architecture Overview

### Frontend (Next.js 14)
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **State Management**: React Query + Zustand
- **UI Components**: Custom component library with Lucide React icons
- **Video Recording**: WebRTC MediaRecorder API
- **File Upload**: React Dropzone

### Backend (Node.js + Express)
- **Framework**: Express.js with TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT tokens
- **File Storage**: Local filesystem (configurable for cloud storage)
- **AI Integration**: OpenAI API for question generation and feedback
- **Validation**: Joi schema validation

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm 8+
- PostgreSQL 14+
- OpenAI API key
- Git

### Quick Setup

1. **Clone and install dependencies**
   ```bash
   git clone <repository-url>
   cd ai-interview-coach
   npm run install:all
   ```

2. **Set up environment variables**
   ```bash
   # Backend
   cp backend/env.example backend/.env
   # Frontend
   cp frontend/env.example frontend/.env
   ```

3. **Configure environment variables**
   ```env
   # Backend .env
   DATABASE_URL="postgresql://username:password@localhost:5432/ai_interview_coach"
   JWT_SECRET="your-super-secret-jwt-key"
   OPENAI_API_KEY="your-openai-api-key"
   PORT=3001
   NODE_ENV=development
   
   # Frontend .env
   NEXT_PUBLIC_API_URL="http://localhost:3001"
   NEXT_PUBLIC_APP_NAME="AI Interview Coach"
   ```

4. **Set up database**
   ```bash
   npm run db:generate
   npm run db:push
   ```

5. **Start development servers**
   ```bash
   npm run dev
   ```

## 📁 Project Structure

### Frontend Structure
```
frontend/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   ├── dashboard/         # Dashboard pages
│   │   ├── interview/         # Interview pages
│   │   ├── resume-upload/     # Resume upload pages
│   │   ├── results/           # Results pages
│   │   └── profile/           # Profile pages
│   ├── components/            # Reusable components
│   │   ├── ui/               # Base UI components
│   │   ├── pages/            # Page-specific components
│   │   └── Layout.tsx        # Main layout component
│   ├── services/             # API services
│   ├── types/                # TypeScript type definitions
│   ├── lib/                  # Utility functions
│   └── hooks/                # Custom React hooks
├── public/                   # Static assets
├── next.config.js           # Next.js configuration
├── tailwind.config.js       # Tailwind CSS configuration
└── tsconfig.json            # TypeScript configuration
```

### Backend Structure
```
backend/
├── src/
│   ├── controllers/          # Route controllers
│   ├── middleware/           # Express middleware
│   ├── models/              # Database models (Prisma)
│   ├── routes/              # API routes
│   ├── services/            # Business logic
│   ├── utils/               # Utility functions
│   └── app.ts               # Express app setup
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── migrations/          # Database migrations
└── uploads/                 # File upload directory
```

## 🛠 Development Workflow

### Code Style and Standards

#### TypeScript
- Use strict TypeScript configuration
- Define interfaces for all data structures
- Use type guards for runtime type checking
- Prefer `interface` over `type` for object shapes

#### React/Next.js
- Use functional components with hooks
- Implement proper error boundaries
- Use React Query for server state management
- Follow Next.js 14 App Router conventions

#### CSS/Styling
- Use Tailwind CSS utility classes
- Follow mobile-first responsive design
- Use CSS custom properties for theming
- Maintain consistent spacing and typography

### Git Workflow

1. **Create feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make changes and commit**
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```

3. **Push and create PR**
   ```bash
   git push origin feature/your-feature-name
   ```

### Commit Message Convention
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes
- `refactor:` Code refactoring
- `test:` Test additions/changes
- `chore:` Build/tooling changes

## 🧪 Testing

### Frontend Testing
```bash
# Run tests
npm run test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

### Backend Testing
```bash
# Run tests
npm run test

# Run tests with coverage
npm run test:coverage
```

### API Testing
- Use Postman or Insomnia for API testing
- Test all endpoints with various scenarios
- Verify error handling and validation

## 🔧 Development Tools

### VS Code Extensions
- TypeScript and JavaScript Language Features
- Tailwind CSS IntelliSense
- ESLint
- Prettier
- Prisma
- GitLens
- Auto Rename Tag

### Browser Extensions
- React Developer Tools
- Redux DevTools (if using Redux)

### Database Tools
- Prisma Studio: `npm run db:studio`
- pgAdmin or DBeaver for PostgreSQL

## 📊 Performance Optimization

### Frontend
- Use Next.js Image component for optimized images
- Implement code splitting with dynamic imports
- Use React.memo for expensive components
- Optimize bundle size with tree shaking

### Backend
- Implement database query optimization
- Use connection pooling
- Implement caching strategies
- Monitor API response times

## 🔒 Security Considerations

### Authentication
- Use secure JWT tokens with expiration
- Implement refresh token rotation
- Validate all user inputs
- Use HTTPS in production

### File Upload
- Validate file types and sizes
- Scan uploaded files for malware
- Store files securely
- Implement proper access controls

### API Security
- Rate limiting
- CORS configuration
- Input validation and sanitization
- SQL injection prevention (Prisma handles this)

## 🚀 Deployment

### Frontend Deployment
```bash
# Build for production
npm run build

# Start production server
npm run start
```

### Backend Deployment
```bash
# Build for production
npm run build

# Start production server
npm run start
```

### Environment Variables
- Use different environment files for different environments
- Never commit sensitive data to version control
- Use environment variable validation

## 🐛 Debugging

### Frontend Debugging
- Use React Developer Tools
- Check browser console for errors
- Use Next.js error pages
- Implement proper error boundaries

### Backend Debugging
- Use logging with different levels
- Implement proper error handling
- Use debugging tools like VS Code debugger
- Monitor database queries

### Database Debugging
- Use Prisma Studio for data inspection
- Check database logs
- Monitor query performance
- Use database migration tools

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/profile` - Get user profile

### Resume Endpoints
- `POST /api/resumes/upload` - Upload resume
- `GET /api/resumes` - Get user resumes
- `GET /api/resumes/:id` - Get specific resume
- `DELETE /api/resumes/:id` - Delete resume

### Interview Endpoints
- `POST /api/interviews` - Create interview
- `GET /api/interviews` - Get user interviews
- `GET /api/interviews/:id` - Get specific interview
- `POST /api/interviews/:id/start` - Start interview
- `POST /api/interviews/:id/complete` - Complete interview

### Questions Endpoints
- `GET /api/interviews/:id/questions` - Get interview questions
- `POST /api/questions/:id/response` - Submit question response

### Feedback Endpoints
- `GET /api/interviews/:id/feedback` - Get interview feedback
- `POST /api/interviews/:id/feedback/generate` - Generate feedback

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Update documentation
6. Submit a pull request

### Code Review Process
- All changes require code review
- Ensure tests pass
- Check for security vulnerabilities
- Verify performance impact
- Update documentation if needed

## 📞 Support

For development support:
- Check the documentation
- Search existing issues
- Create a new issue with detailed information
- Contact the development team

## 🔄 Updates and Maintenance

### Dependencies
- Regularly update dependencies
- Check for security vulnerabilities
- Test thoroughly after updates
- Keep documentation updated

### Database Migrations
- Always backup before migrations
- Test migrations in development
- Use Prisma migration tools
- Document breaking changes

This development guide should help you get started and maintain high-quality code throughout the project lifecycle. 