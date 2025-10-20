import { api } from '@/lib/axios'
import { Comment, PaginatedResponse } from '@/types'

export interface CreateCommentDto {
  content: string
}

export interface UpdateCommentDto {
  content: string
}

export const commentsApi = {
  getComments: async (articleId: string): Promise<Comment[]> => {
    const { data } = await api.get<PaginatedResponse<Comment>>(`/articles/${articleId}/comments`)
    return data.data  // Extract data array from pagination wrapper
  },

  createComment: async (articleId: string, comment: CreateCommentDto): Promise<Comment> => {
    const { data } = await api.post<Comment>(`/articles/${articleId}/comments`, comment)
    return data
  },

  updateComment: async (commentId: string, comment: UpdateCommentDto): Promise<Comment> => {
    const { data } = await api.put<Comment>(`/comments/${commentId}`, comment)
    return data
  },

  deleteComment: async (commentId: string): Promise<void> => {
    await api.delete(`/comments/${commentId}`)
  },
}
