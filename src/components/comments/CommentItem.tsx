import { useState } from 'react'
import { format } from 'date-fns'
import { Comment } from '@/types'
import { useAuthStore } from '@/stores/authStore'
import { useUpdateComment, useDeleteComment } from '@/hooks/useComments'
import { Button } from '@/components/ui/Button'
import { CommentForm } from './CommentForm'

interface CommentItemProps {
  comment: Comment
  articleId: string
}

export const CommentItem = ({ comment, articleId }: CommentItemProps) => {
  const [isEditing, setIsEditing] = useState(false)
  const { user } = useAuthStore()
  const updateComment = useUpdateComment()
  const deleteComment = useDeleteComment(articleId)

  const isAuthor = user?.id === comment.user_id

  const handleUpdate = (content: string) => {
    updateComment.mutate(
      { id: comment.id, data: { content } },
      {
        onSuccess: () => setIsEditing(false),
      }
    )
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this comment?')) {
      deleteComment.mutate(comment.id)
    }
  }

  return (
    <div className="bg-gray-50 rounded-lg p-4">
      <div className="flex items-start justify-between mb-2">
        <div>
          <span className="font-medium text-gray-900">
            {comment.user?.username || 'Anonymous'}
          </span>
          <span className="text-sm text-gray-500 ml-2">
            {format(new Date(comment.created_at), 'MMM d, yyyy')}
          </span>
        </div>
        {isAuthor && !isEditing && (
          <div className="flex gap-2">
            <button
              onClick={() => setIsEditing(true)}
              className="text-sm text-primary-600 hover:underline"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="text-sm text-red-600 hover:underline"
            >
              Delete
            </button>
          </div>
        )}
      </div>
      {isEditing ? (
        <CommentForm
          initialValue={comment.content}
          onSubmit={handleUpdate}
          isLoading={updateComment.isPending}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <p className="text-gray-700 whitespace-pre-wrap">{comment.content}</p>
      )}
    </div>
  )
}
