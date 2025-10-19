import { useParams } from 'react-router-dom'
import { useArticle, useUpdateArticle } from '@/hooks/useArticles'
import { ArticleForm, ArticleFormData } from '@/components/articles/ArticleForm'
import { Spinner } from '@/components/ui/Spinner'
import { ErrorMessage } from '@/components/ui/ErrorMessage'

export const EditArticle = () => {
  const { id } = useParams<{ id: string }>()
  const { data: article, isLoading, error } = useArticle(id!)
  const updateArticle = useUpdateArticle(id!)

  const handleSubmit = (data: ArticleFormData) => {
    updateArticle.mutate(data)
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
    <div>
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Edit Article</h1>
      <ArticleForm
        initialData={article}
        onSubmit={handleSubmit}
        isLoading={updateArticle.isPending}
        submitLabel="Update Article"
      />
    </div>
  )
}
