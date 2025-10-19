import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { articlesApi, CreateArticleDto, GetArticlesParams, UpdateArticleDto } from '@/api/articles'
import toast from 'react-hot-toast'

export const useArticles = (params: GetArticlesParams = {}) => {
  return useQuery({
    queryKey: ['articles', params],
    queryFn: () => articlesApi.getArticles(params),
  })
}

export const useArticle = (id: string) => {
  return useQuery({
    queryKey: ['articles', id],
    queryFn: () => articlesApi.getArticle(id),
    enabled: !!id,
  })
}

export const useMyArticles = (params: GetArticlesParams = {}) => {
  return useQuery({
    queryKey: ['myArticles', params],
    queryFn: () => articlesApi.getMyArticles(params),
  })
}

export const useCreateArticle = () => {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (data: CreateArticleDto) => articlesApi.createArticle(data),
    onSuccess: (article) => {
      queryClient.invalidateQueries({ queryKey: ['articles'] })
      queryClient.invalidateQueries({ queryKey: ['myArticles'] })
      toast.success('Article created successfully!')
      navigate(`/articles/${article.id}`)
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to create article')
    },
  })
}

export const useUpdateArticle = (id: string) => {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (data: UpdateArticleDto) => articlesApi.updateArticle(id, data),
    onSuccess: (article) => {
      queryClient.invalidateQueries({ queryKey: ['articles'] })
      queryClient.invalidateQueries({ queryKey: ['myArticles'] })
      queryClient.invalidateQueries({ queryKey: ['articles', id] })
      toast.success('Article updated successfully!')
      navigate(`/articles/${article.id}`)
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to update article')
    },
  })
}

export const useDeleteArticle = () => {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (id: string) => articlesApi.deleteArticle(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['articles'] })
      queryClient.invalidateQueries({ queryKey: ['myArticles'] })
      toast.success('Article deleted successfully!')
      navigate('/my-articles')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to delete article')
    },
  })
}
