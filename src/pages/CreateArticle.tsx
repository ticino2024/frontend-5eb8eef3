import { useCreateArticle } from '@/hooks/useArticles'
import { ArticleForm, ArticleFormData } from '@/components/articles/ArticleForm'

export const CreateArticle = () => {
  const createArticle = useCreateArticle()

  const handleSubmit = (data: ArticleFormData) => {
    createArticle.mutate(data)
  }

  return (
    <div>
      <h1 className="text-4xl font-bold text-gray-900 mb-8">
        Write New Article
      </h1>
      <ArticleForm
        onSubmit={handleSubmit}
        isLoading={createArticle.isPending}
        submitLabel="Create Article"
      />
    </div>
  )
}
