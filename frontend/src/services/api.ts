import axios, { AxiosInstance, AxiosResponse } from 'axios'
import { ApiResponse, PaginatedResponse } from '@/types'

// Create axios instance with default config
const api: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor to handle errors
api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response
  },
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('authToken')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth API
export const authAPI = {
  login: async (email: string, password: string) => {
    const response = await api.post<ApiResponse<{ token: string; user: any }>>('/api/auth/login', {
      email,
      password,
    })
    return response.data
  },

  register: async (name: string, email: string, password: string) => {
    const response = await api.post<ApiResponse<{ token: string; user: any }>>('/api/auth/register', {
      name,
      email,
      password,
    })
    return response.data
  },

  logout: async () => {
    const response = await api.post<ApiResponse<void>>('/api/auth/logout')
    return response.data
  },

  getProfile: async () => {
    const response = await api.get<ApiResponse<any>>('/api/auth/profile')
    return response.data
  },
}

// Resume API
export const resumeAPI = {
  upload: async (file: File, jobDescription?: string) => {
    const formData = new FormData()
    formData.append('resume', file)
    if (jobDescription) {
      formData.append('jobDescription', jobDescription)
    }

    const response = await api.post<ApiResponse<any>>('/api/resumes/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return response.data
  },

  getAll: async (page = 1, limit = 10) => {
    const response = await api.get<PaginatedResponse<any>>('/api/resumes', {
      params: { page, limit },
    })
    return response.data
  },

  getById: async (id: string) => {
    const response = await api.get<ApiResponse<any>>(`/api/resumes/${id}`)
    return response.data
  },

  delete: async (id: string) => {
    const response = await api.delete<ApiResponse<void>>(`/api/resumes/${id}`)
    return response.data
  },
}

// Interview API
export const interviewAPI = {
  create: async (resumeId: string, jobDescription?: string) => {
    const response = await api.post<ApiResponse<any>>('/api/interviews', {
      resumeId,
      jobDescription,
    })
    return response.data
  },

  getAll: async (page = 1, limit = 10) => {
    const response = await api.get<PaginatedResponse<any>>('/api/interviews', {
      params: { page, limit },
    })
    return response.data
  },

  getById: async (id: string) => {
    const response = await api.get<ApiResponse<any>>(`/api/interviews/${id}`)
    return response.data
  },

  start: async (id: string) => {
    const response = await api.post<ApiResponse<any>>(`/api/interviews/${id}/start`)
    return response.data
  },

  complete: async (id: string) => {
    const response = await api.post<ApiResponse<any>>(`/api/interviews/${id}/complete`)
    return response.data
  },

  cancel: async (id: string) => {
    const response = await api.post<ApiResponse<any>>(`/api/interviews/${id}/cancel`)
    return response.data
  },
}

// Questions API
export const questionsAPI = {
  getByInterview: async (interviewId: string) => {
    const response = await api.get<ApiResponse<any[]>>(`/api/interviews/${interviewId}/questions`)
    return response.data
  },

  submitResponse: async (questionId: string, response: any) => {
    const responseData = await api.post<ApiResponse<any>>(`/api/questions/${questionId}/response`, response)
    return responseData.data
  },
}

// Feedback API
export const feedbackAPI = {
  getByInterview: async (interviewId: string) => {
    const response = await api.get<ApiResponse<any>>(`/api/interviews/${interviewId}/feedback`)
    return response.data
  },

  generateFeedback: async (interviewId: string) => {
    const response = await api.post<ApiResponse<any>>(`/api/interviews/${interviewId}/feedback/generate`)
    return response.data
  },
}

// User API
export const userAPI = {
  updateProfile: async (data: any) => {
    const response = await api.put<ApiResponse<any>>('/api/users/profile', data)
    return response.data
  },

  changePassword: async (currentPassword: string, newPassword: string) => {
    const response = await api.put<ApiResponse<void>>('/api/users/password', {
      currentPassword,
      newPassword,
    })
    return response.data
  },

  deleteAccount: async () => {
    const response = await api.delete<ApiResponse<void>>('/api/users/account')
    return response.data
  },
}

export default api 