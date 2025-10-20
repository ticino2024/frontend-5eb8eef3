import { api } from '@/lib/axios'
import { AuthResponse, LoginCredentials, SignupCredentials, User } from '@/types'

export const authApi = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>('/auth/login', {
      email: credentials.email,
      password: credentials.password,
    })
    return data
  },

  signup: async (credentials: SignupCredentials): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>('/auth/register', {
      email: credentials.email,
      name: credentials.username,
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
