import { Link } from 'react-router-dom'
import { format } from 'date-fns'
import { Article } from '@/types'
import { Card } from '@/components/ui/Card'

interface ArticleCardProps {
  article: Article
}

export const ArticleCard = ({ article }: ArticleCardProps) => {
  return (
    <Link to={`/articles/${article.id}`}>
      <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
        <div className="flex flex-col h-full">
          <h2 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
            {article.title}
          </h2>
          {article.excerpt && (
            <p className="text-gray-600 mb-4 line-clamp-3">
              {article.excerpt}
            </p>
          )}
          <div className="mt-auto pt-4 flex items-center justify-between text-sm text-gray-500">
            <span className="font-medium">
              {article.author?.username || 'Anonymous'}
            </span>
            <span>{format(new Date(article.created_at), 'MMM d, yyyy')}</span>
          </div>
          {article.comments_count !== undefined && (
            <div className="mt-2 text-sm text-gray-500">
              {article.comments_count}{' '}
              {article.comments_count === 1 ? 'comment' : 'comments'}
            </div>
          )}
        </div>
      </Card>
    </Link>
  )
}
