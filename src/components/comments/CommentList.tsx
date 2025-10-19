import { Comment } from '@/types'
import { CommentItem } from './CommentItem'

interface CommentListProps {
  comments: Comment[]
  articleId: string
}

export const CommentList = ({ comments, articleId }: CommentListProps) => {
  return (
    <div className="space-y-4">
      {comments.map((comment) => (
        <CommentItem key={comment.id} comment={comment} articleId={articleId} />
      ))}
    </div>
  )
}
