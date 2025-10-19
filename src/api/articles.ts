import { api } from '@/lib/axios'
import { Article, PaginatedResponse } from '@/types'

export interface CreateArticleDto {
  title: string
  content: string
  excerpt?: string
  published: boolean
}

export interface UpdateArticleDto {
  title?: string
  content?: string
  excerpt?: string
  published?: boolean
}

export interface GetArticlesParams {
  page?: number
  per_page?: number
  published?: boolean
  author_id?: string
}

export const articlesApi = {
  getArticles: async (params: GetArticlesParams = {}): Promise<PaginatedResponse<Article>> => {
    const { data } = await api.get<PaginatedResponse<Article>>('/articles', { params })
    return data
  },

  getArticle: async (id: string): Promise<Article> => {
    const { data } = await api.get<Article>(`/articles/${id}`)
    return data
  },

  createArticle: async (article: CreateArticleDto): Promise<Article> => {
    const { data } = await api.post<Article>('/articles', article)
    return data
  },

  updateArticle: async (id: string, article: UpdateArticleDto): Promise<Article> => {
    const { data } = await api.put<Article>(`/articles/${id}`, article)
    return data
  },

  deleteArticle: async (id: string): Promise<void> => {
    await api.delete(`/articles/${id}`)
  },

  getMyArticles: async (params: Omit<GetArticlesParams, 'author_id'> = {}): Promise<PaginatedResponse<Article>> => {
    const { data } = await api.get<PaginatedResponse<Article>>('/articles/me', { params })
    return data
  },
}
