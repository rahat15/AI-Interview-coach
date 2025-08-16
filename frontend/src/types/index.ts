// User types
export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  createdAt: string
  updatedAt: string
}

// Resume types
export interface Resume {
  id: string
  userId: string
  filename: string
  originalName: string
  fileSize: number
  mimeType: string
  parsedData?: ParsedResumeData
  createdAt: string
  updatedAt: string
}

export interface ParsedResumeData {
  skills: string[]
  experience: WorkExperience[]
  education: Education[]
  contact: ContactInfo
  summary?: string
}

export interface WorkExperience {
  company: string
  position: string
  startDate: string
  endDate?: string
  description: string
  skills: string[]
}

export interface Education {
  institution: string
  degree: string
  field: string
  startDate: string
  endDate?: string
  gpa?: number
}

export interface ContactInfo {
  email: string
  phone?: string
  location?: string
  linkedin?: string
}

// Interview types
export interface Interview {
  id: string
  userId: string
  resumeId: string
  jobDescription?: string
  status: InterviewStatus
  duration: number
  score?: number
  feedback?: InterviewFeedback
  createdAt: string
  updatedAt: string
}

export enum InterviewStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

// Question types
export interface Question {
  id: string
  interviewId: string
  text: string
  type: QuestionType
  category: string
  order: number
  timeLimit?: number
  createdAt: string
}

export enum QuestionType {
  BEHAVIORAL = 'BEHAVIORAL',
  TECHNICAL = 'TECHNICAL',
  SITUATIONAL = 'SITUATIONAL',
  GENERAL = 'GENERAL'
}

// Response types
export interface Response {
  id: string
  questionId: string
  interviewId: string
  videoUrl?: string
  transcription?: string
  duration: number
  createdAt: string
}

// Feedback types
export interface InterviewFeedback {
  id: string
  interviewId: string
  overallScore: number
  starStructureScore: number
  clarityScore: number
  emotionalCuesScore: number
  detailedFeedback: string
  improvementAreas: string[]
  strengths: string[]
  createdAt: string
}

// API Response types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

// Form types
export interface LoginForm {
  email: string
  password: string
}

export interface RegisterForm {
  name: string
  email: string
  password: string
  confirmPassword: string
}

export interface ResumeUploadForm {
  file: File
  jobDescription?: string
}

// Video recording types
export interface VideoRecorder {
  startRecording: () => Promise<void>
  stopRecording: () => Promise<Blob>
  pauseRecording: () => void
  resumeRecording: () => void
  isRecording: boolean
  duration: number
}

// Component props types
export interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  loading?: boolean
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  className?: string
}

export interface CardProps {
  children: React.ReactNode
  className?: string
  padding?: 'sm' | 'md' | 'lg'
  shadow?: 'none' | 'soft' | 'medium' | 'large'
}

export interface InputProps {
  label?: string
  placeholder?: string
  value: string
  onChange: (value: string) => void
  type?: 'text' | 'email' | 'password' | 'number' | 'tel'
  required?: boolean
  disabled?: boolean
  error?: string
  className?: string
} 