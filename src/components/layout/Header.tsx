import { Link } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui/Button'
import { config } from '@/config/env'

export const Header = () => {
  const { isAuthenticated, user, logout } = useAuth()

  return (
    <header className="bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-2xl font-bold text-primary-600">
              {config.appName}
            </Link>
            <div className="hidden md:flex gap-6">
              <Link
                to="/"
                className="text-gray-700 hover:text-primary-600 transition-colors"
              >
                Home
              </Link>
              <Link
                to="/chat"
                className="text-gray-700 hover:text-primary-600 transition-colors"
              >
                🤖 AI Chat
              </Link>
              {isAuthenticated && (
                <>
                  <Link
                    to="/my-articles"
                    className="text-gray-700 hover:text-primary-600 transition-colors"
                  >
                    My Articles
                  </Link>
                  <Link
                    to="/articles/new"
                    className="text-gray-700 hover:text-primary-600 transition-colors"
                  >
                    Write Article
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <span className="text-gray-700 hidden sm:inline">
                  {user?.username}
                </span>
                <Button variant="secondary" onClick={logout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="secondary">Login</Button>
                </Link>
                <Link to="/signup">
                  <Button variant="primary">Sign Up</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  )
}
