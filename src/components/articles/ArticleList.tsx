import { Article } from '@/types'
import { ArticleCard } from './ArticleCard'
import { EmptyState } from '@/components/ui/EmptyState'

interface ArticleListProps {
  articles: Article[]
  emptyMessage?: string
}

export const ArticleList = ({ articles, emptyMessage = 'No articles found' }: ArticleListProps) => {
  if (articles.length === 0) {
    return <EmptyState title={emptyMessage} />
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  )
}
