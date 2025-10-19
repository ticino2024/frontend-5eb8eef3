import { useComments, useCreateComment } from '@/hooks/useComments'
import { useAuthStore } from '@/stores/authStore'
import { CommentForm } from './CommentForm'
import { CommentList } from './CommentList'
import { Spinner } from '@/components/ui/Spinner'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { EmptyState } from '@/components/ui/EmptyState'

interface CommentSectionProps {
  articleId: string
}

export const CommentSection = ({ articleId }: CommentSectionProps) => {
  const { data: comments, isLoading, error } = useComments(articleId)
  const createComment = useCreateComment(articleId)
  const { isAuthenticated } = useAuthStore()

  const handleSubmit = (content: string) => {
    createComment.mutate({ content })
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Comments</h2>

      {isAuthenticated && (
        <div className="mb-8">
          <CommentForm
            onSubmit={handleSubmit}
            isLoading={createComment.isPending}
          />
        </div>
      )}

      {isLoading ? (
        <div className="flex justify-center py-8">
          <Spinner />
        </div>
      ) : error ? (
        <ErrorMessage message="Failed to load comments" />
      ) : comments && comments.length > 0 ? (
        <CommentList comments={comments} articleId={articleId} />
      ) : (
        <EmptyState
          title="No comments yet"
          description={
            isAuthenticated
              ? 'Be the first to comment!'
              : 'Login to leave a comment'
          }
        />
      )}
    </div>
  )
}
