import { useParams, Link, useNavigate } from 'react-router-dom'
import { format } from 'date-fns'
import ReactMarkdown from 'react-markdown'
import { useArticle, useDeleteArticle } from '@/hooks/useArticles'
import { useAuthStore } from '@/stores/authStore'
import { Spinner } from '@/components/ui/Spinner'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { CommentSection } from '@/components/comments/CommentSection'

export const ArticleDetail = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: article, isLoading, error } = useArticle(id!)
  const deleteArticle = useDeleteArticle()
  const { user } = useAuthStore()

  const isAuthor = user?.id === article?.author_id

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this article?')) {
      deleteArticle.mutate(id!)
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <Spinner />
      </div>
    )
  }

  if (error || !article) {
    return <ErrorMessage message="Failed to load article" />
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {article.title}
          </h1>
          <div className="flex items-center justify-between text-gray-600">
            <div className="flex items-center gap-4">
              <span className="font-medium">
                By {article.author?.username || 'Anonymous'}
              </span>
              <span>
                {format(new Date(article.created_at), 'MMMM d, yyyy')}
              </span>
            </div>
            {!article.published && (
              <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">
                Draft
              </span>
            )}
          </div>
        </div>

        {isAuthor && (
          <div className="mb-6 flex gap-4">
            <Link to={`/articles/${id}/edit`}>
              <Button variant="secondary">Edit</Button>
            </Link>
            <Button
              variant="danger"
              onClick={handleDelete}
              isLoading={deleteArticle.isPending}
            >
              Delete
            </Button>
          </div>
        )}

        <div className="prose prose-slate max-w-none mb-8">
          <ReactMarkdown>{article.content}</ReactMarkdown>
        </div>

        <div className="border-t pt-6">
          <CommentSection articleId={id!} />
        </div>
      </Card>
    </div>
  )
}
