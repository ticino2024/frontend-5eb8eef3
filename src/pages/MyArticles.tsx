import { Link } from 'react-router-dom'
import { useMyArticles } from '@/hooks/useArticles'
import { ArticleList } from '@/components/articles/ArticleList'
import { Spinner } from '@/components/ui/Spinner'
import { ErrorMessage } from '@/components/ui/ErrorMessage'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'

export const MyArticles = () => {
  const { data, isLoading, error } = useMyArticles()

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <Spinner />
      </div>
    )
  }

  if (error) {
    return <ErrorMessage message="Failed to load your articles" />
  }

  return (
    <div>
      <div className="mb-8 flex justify-between items-center">
        <h1 className="text-4xl font-bold text-gray-900">My Articles</h1>
        <Link to="/articles/new">
          <Button>Write New Article</Button>
        </Link>
      </div>
      {data?.items.length === 0 ? (
        <EmptyState
          title="No articles yet"
          description="Start writing your first article"
          action={
            <Link to="/articles/new">
              <Button>Write Article</Button>
            </Link>
          }
        />
      ) : (
        <ArticleList articles={data?.items || []} />
      )}
    </div>
  )
}
