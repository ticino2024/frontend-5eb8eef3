import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { authApi } from '@/api/auth'
import { useAuthStore } from '@/stores/authStore'
import { LoginCredentials, SignupCredentials } from '@/types'
import toast from 'react-hot-toast'

export const useAuth = () => {
  const { user, token, isAuthenticated, setAuth, clearAuth } = useAuthStore()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const loginMutation = useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      setAuth(data.user, data.access_token)
      queryClient.invalidateQueries()
      toast.success('Login successful!')
      navigate('/')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Login failed')
    },
  })

  const signupMutation = useMutation({
    mutationFn: authApi.signup,
    onSuccess: (data) => {
      setAuth(data.user, data.access_token)
      queryClient.invalidateQueries()
      toast.success('Account created successfully!')
      navigate('/')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Signup failed')
    },
  })

  const logout = () => {
    clearAuth()
    queryClient.clear()
    authApi.logout()
    toast.success('Logged out successfully')
    navigate('/login')
  }

  const login = (credentials: LoginCredentials) => {
    loginMutation.mutate(credentials)
  }

  const signup = (credentials: SignupCredentials) => {
    signupMutation.mutate(credentials)
  }

  return {
    user,
    token,
    isAuthenticated,
    login,
    signup,
    logout,
    isLoading: loginMutation.isPending || signupMutation.isPending,
  }
}

export const useCurrentUser = () => {
  const { isAuthenticated } = useAuthStore()

  return useQuery({
    queryKey: ['currentUser'],
    queryFn: authApi.getCurrentUser,
    enabled: isAuthenticated,
  })
}
