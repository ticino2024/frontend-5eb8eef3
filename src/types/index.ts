export interface User {
  id: string
  email: string
  username: string
  created_at: string
  updated_at: string
}

export interface Article {
  id: string
  title: string
  content: string
  excerpt?: string
  author_id: string
  author?: User
  published: boolean
  created_at: string
  updated_at: string
  comments_count?: number
}

export interface Comment {
  id: string
  content: string
  article_id: string
  user_id: string
  user?: User
  created_at: string
  updated_at: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface SignupCredentials {
  email: string
  username: string
  password: string
  confirmPassword: string
}

export interface AuthResponse {
  access_token: string
  token_type: string
  user: User
}

export interface ApiError {
  message: string
  details?: Record<string, string[]>
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  size: number
  pages: number
}

export interface AgentMessage {
  id: string
  content: string
  role: 'user' | 'agent'
  timestamp: string
}
