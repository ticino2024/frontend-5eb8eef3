import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { commentsApi, CreateCommentDto, UpdateCommentDto } from '@/api/comments'
import toast from 'react-hot-toast'

export const useComments = (articleId: string) => {
  return useQuery({
    queryKey: ['comments', articleId],
    queryFn: () => commentsApi.getComments(articleId),
    enabled: !!articleId,
  })
}

export const useCreateComment = (articleId: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateCommentDto) => commentsApi.createComment(articleId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', articleId] })
      queryClient.invalidateQueries({ queryKey: ['articles', articleId] })
      toast.success('Comment added successfully!')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to add comment')
    },
  })
}

export const useUpdateComment = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateCommentDto }) =>
      commentsApi.updateComment(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments'] })
      toast.success('Comment updated successfully!')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to update comment')
    },
  })
}

export const useDeleteComment = (articleId: string) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => commentsApi.deleteComment(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['comments', articleId] })
      queryClient.invalidateQueries({ queryKey: ['articles', articleId] })
      toast.success('Comment deleted successfully!')
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to delete comment')
    },
  })
}
