import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { ArticleCard } from '../ArticleCard'
import { Article } from '@/types'

const mockArticle: Article = {
  id: '1',
  title: 'Test Article',
  content: 'Test content',
  excerpt: 'Test excerpt',
  author_id: 'user1',
  author: {
    id: 'user1',
    username: 'testuser',
    email: 'test@example.com',
    created_at: '2024-01-01',
    updated_at: '2024-01-01',
  },
  published: true,
  created_at: '2024-01-01',
  updated_at: '2024-01-01',
  comments_count: 5,
}

describe('ArticleCard', () => {
  it('renders article information', () => {
    render(
      <BrowserRouter>
        <ArticleCard article={mockArticle} />
      </BrowserRouter>
    )

    expect(screen.getByText('Test Article')).toBeInTheDocument()
    expect(screen.getByText('Test excerpt')).toBeInTheDocument()
    expect(screen.getByText('testuser')).toBeInTheDocument()
    expect(screen.getByText('5 comments')).toBeInTheDocument()
  })

  it('shows "comment" in singular when count is 1', () => {
    const article = { ...mockArticle, comments_count: 1 }
    render(
      <BrowserRouter>
        <ArticleCard article={article} />
      </BrowserRouter>
    )

    expect(screen.getByText('1 comment')).toBeInTheDocument()
  })

  it('links to article detail page', () => {
    render(
      <BrowserRouter>
        <ArticleCard article={mockArticle} />
      </BrowserRouter>
    )

    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', '/articles/1')
  })
})
