# AI Interview Coach Platform

A professional video-based AI interview coaching platform that simulates real job interviews using dynamic questions based on resume and job description, records user responses via webcam, and provides AI-powered feedback on STAR structure, clarity, and emotional cues.

## 🚀 Features

### Core Features
- **Resume Parsing**: Extract skills, experience, and qualifications from uploaded resumes
- **Dynamic Question Generation**: AI-powered questions based on resume and job description
- **Video Recording**: Webcam-based response recording with WebRTC
- **Speech-to-Text**: Real-time transcription of interview responses
- **AI Feedback**: Comprehensive analysis of STAR structure, clarity, and emotional cues
- **Interview Simulation**: Realistic interview environment with timer and progress tracking

### Technical Features
- **Modern UI/UX**: Clean, professional interface with Tailwind CSS
- **Real-time Processing**: Live transcription and feedback
- **Secure Storage**: Encrypted video and data storage
- **Responsive Design**: Works on desktop and mobile devices
- **Type Safety**: Full TypeScript implementation
- **SEO Optimized**: Server-side rendering with Next.js

## 🛠 Tech Stack

### Frontend
- **Next.js 14** with App Router
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **React Query** for state management
- **WebRTC** for video recording
- **Framer Motion** for animations

### Backend
- **Node.js** with Express
- **TypeScript** for type safety
- **Prisma** ORM for database management
- **PostgreSQL** for data storage
- **JWT** for authentication
- **Multer** for file uploads
- **OpenAI API** for AI features

### Development Tools
- **ESLint** and **Prettier** for code formatting
- **Husky** for git hooks
- **Concurrently** for running multiple services

## 📁 Project Structure

```
ai-interview-coach/
├── frontend/                 # Next.js frontend application
│   ├── src/
│   │   ├── app/             # Next.js App Router pages
│   │   ├── components/      # Reusable UI components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── services/       # API services
│   │   ├── types/          # TypeScript type definitions
│   │   └── utils/          # Utility functions
│   └── public/             # Static assets
├── backend/                 # Node.js backend API
│   ├── src/
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Express middleware
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   └── utils/          # Utility functions
│   └── prisma/             # Database schema and migrations
├── shared/                  # Shared types and utilities
└── docs/                   # Documentation
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm 8+
- PostgreSQL 14+
- OpenAI API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-interview-coach
   ```

2. **Install dependencies**
   ```bash
   npm run install:all
   ```

3. **Set up environment variables**
   ```bash
   cp backend/env.example backend/.env
   cp frontend/env.example frontend/.env
   ```
   
   Edit the `.env` files with your configuration:
   - Database connection string
   - OpenAI API key
   - JWT secret
   - Other required environment variables

4. **Set up the database**
   ```bash
   npm run db:generate
   npm run db:push
   ```

5. **Start the development servers**
   ```bash
   npm run dev
   ```

   This will start:
   - Frontend: http://localhost:3000
   - Backend: http://localhost:3001
   - Prisma Studio: http://localhost:5555

## 🔧 Development

### Available Scripts

- `npm run dev` - Start both frontend and backend in development mode
- `npm run dev:frontend` - Start only the frontend
- `npm run dev:backend` - Start only the backend
- `npm run build` - Build both frontend and backend for production
- `npm run start` - Start production frontend server
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push database schema changes
- `npm run db:studio` - Open Prisma Studio for database management

### Database Management

The project uses Prisma as the ORM. Key commands:

```bash
# Generate Prisma client after schema changes
npm run db:generate

# Push schema changes to database
npm run db:push

# Open Prisma Studio for database management
npm run db:studio
```

## 📝 Environment Variables

### Backend (.env)
```env
DATABASE_URL="postgresql://username:password@localhost:5432/ai_interview_coach"
JWT_SECRET="your-jwt-secret"
OPENAI_API_KEY="your-openai-api-key"
PORT=3001
NODE_ENV=development
```

### Frontend (.env)
```env
NEXT_PUBLIC_API_URL="http://localhost:3001"
NEXT_PUBLIC_APP_NAME="AI Interview Coach"
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support, email support@aiinterviewcoach.com or create an issue in the repository. 