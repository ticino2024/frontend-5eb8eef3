import { useState } from 'react'
import { Textarea } from '@/components/ui/Textarea'
import { Button } from '@/components/ui/Button'

interface CommentFormProps {
  onSubmit: (content: string) => void
  isLoading?: boolean
  initialValue?: string
  onCancel?: () => void
}

export const CommentForm = ({
  onSubmit,
  isLoading = false,
  initialValue = '',
  onCancel,
}: CommentFormProps) => {
  const [content, setContent] = useState(initialValue)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (content.trim()) {
      onSubmit(content)
      setContent('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write a comment..."
        rows={3}
      />
      <div className="flex gap-2">
        <Button type="submit" isLoading={isLoading} disabled={!content.trim()}>
          Post Comment
        </Button>
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  )
}
