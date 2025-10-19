import { api } from '@/lib/axios'
import { AuthResponse, LoginCredentials, SignupCredentials, User } from '@/types'

export const authApi = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const formData = new FormData()
    formData.append('username', credentials.email)
    formData.append('password', credentials.password)
    
    const { data } = await api.post<AuthResponse>('/auth/login', formData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    })
    return data
  },

  signup: async (credentials: SignupCredentials): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>('/auth/signup', {
      email: credentials.email,
      username: credentials.username,
      password: credentials.password,
    })
    return data
  },

  getCurrentUser: async (): Promise<User> => {
    const { data } = await api.get<User>('/auth/me')
    return data
  },

  logout: () => {
    // Client-side logout, server doesn't need to be notified for JWT
    return Promise.resolve()
  },
}
