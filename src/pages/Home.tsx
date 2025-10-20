import { useArticles } from '@/hooks/useArticles'
import { ArticleList } from '@/components/articles/ArticleList'
import { Spinner } from '@/components/ui/Spinner'
import { ErrorMessage } from '@/components/ui/ErrorMessage'

export const Home = () => {
  const { data, isLoading, error } = useArticles({ published: true, size: 50 })

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <Spinner />
      </div>
    )
  }

  if (error) {
    return <ErrorMessage message="Failed to load articles" />
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Welcome to Blog Platform
        </h1>
        <p className="text-gray-600">
          Discover and share amazing articles from our community
        </p>
      </div>
      <ArticleList articles={data?.data || []} />
    </div>
  )
}
