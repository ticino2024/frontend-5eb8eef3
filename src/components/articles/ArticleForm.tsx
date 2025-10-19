import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

const articleSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  content: z.string().min(10, 'Content must be at least 10 characters'),
  excerpt: z.string().max(200, 'Excerpt must be less than 200 characters').optional(),
  published: z.boolean(),
})

export type ArticleFormData = z.infer<typeof articleSchema>

interface ArticleFormProps {
  initialData?: Partial<ArticleFormData>
  onSubmit: (data: ArticleFormData) => void
  isLoading?: boolean
  submitLabel?: string
}

export const ArticleForm = ({
  initialData,
  onSubmit,
  isLoading = false,
  submitLabel = 'Submit',
}: ArticleFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ArticleFormData>({
    resolver: zodResolver(articleSchema),
    defaultValues: {
      published: false,
      ...initialData,
    },
  })

  return (
    <Card>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Input
          label="Title"
          placeholder="Enter article title"
          error={errors.title?.message}
          {...register('title')}
        />
        <Input
          label="Excerpt (optional)"
          placeholder="Brief summary of the article"
          error={errors.excerpt?.message}
          {...register('excerpt')}
        />
        <Textarea
          label="Content (Markdown supported)"
          placeholder="Write your article content here..."
          rows={15}
          error={errors.content?.message}
          {...register('content')}
        />
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="published"
            className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            {...register('published')}
          />
          <label htmlFor="published" className="text-sm text-gray-700">
            Publish immediately
          </label>
        </div>
        <div className="flex gap-4">
          <Button type="submit" isLoading={isLoading}>
            {submitLabel}
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => window.history.back()}
          >
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  )
}
