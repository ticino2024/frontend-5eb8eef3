import { useState, useEffect, useRef } from 'react'
import { useAuthStore } from '@/stores/authStore'
import toast from 'react-hot-toast'
import { AgentMessage } from '@/types'
import { agentApi } from '@/api/agent'
import { ChatMessage } from '@/components/chat/ChatMessage'
import { ChatInput } from '@/components/chat/ChatInput'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Spinner } from '@/components/ui/Spinner'

export const Chat = () => {
  const { user } = useAuthStore()
  const [messages, setMessages] = useState<AgentMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const sessionId = user?.id || 'anonymous'

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (content: string) => {
    const userMessage: AgentMessage = {
      id: Date.now().toString(),
      content,
      role: 'user',
      timestamp: new Date().toISOString(),
    }

    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)

    try {
      const response = await agentApi.query({
        query: content,
        session_id: sessionId,
      })

      const agentMessage: AgentMessage = {
        id: (Date.now() + 1).toString(),
        content: response.response,
        role: 'agent',
        timestamp: new Date().toISOString(),
      }

      setMessages((prev) => [...prev, agentMessage])
    } catch (error) {
      console.error('Agent query error:', error)
      toast.error('Failed to get response from AI agent')
      
      const errorMessage: AgentMessage = {
        id: (Date.now() + 1).toString(),
        content: 'Sorry, I encountered an error. Please make sure the AI agent is properly configured with an API key.',
        role: 'agent',
        timestamp: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleClearChat = async () => {
    if (window.confirm('Are you sure you want to clear the chat history?')) {
      try {
        await agentApi.clearSession(sessionId)
        setMessages([])
        toast.success('Chat history cleared')
      } catch (error) {
        console.error('Clear session error:', error)
        // Clear locally even if API call fails
        setMessages([])
        toast.success('Chat history cleared')
      }
    }
  }

  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-200px)] flex flex-col">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">AI Chat Assistant</h1>
          <p className="text-gray-600 mt-2">
            Ask questions about blog articles and get intelligent responses
          </p>
        </div>
        {messages.length > 0 && (
          <Button variant="secondary" onClick={handleClearChat}>
            Clear Chat
          </Button>
        )}
      </div>

      <Card className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-6">
          {messages.length === 0 ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center max-w-2xl">
                <div className="text-6xl mb-4">🤖</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Welcome to AI Chat Assistant
                </h2>
                <p className="text-gray-600 mb-6">
                  I can help you find articles, answer questions about the blog content,
                  and provide insights using semantic search.
                </p>
                <div className="text-left bg-gray-50 rounded-lg p-4">
                  <p className="font-semibold text-gray-900 mb-2">Try asking:</p>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>• "What articles are available about Python?"</li>
                    <li>• "Find articles about machine learning"</li>
                    <li>• "What are the latest articles?"</li>
                    <li>• "Show me articles about web development"</li>
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div>
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}
              {isLoading && (
                <div className="flex justify-start mb-4">
                  <div className="bg-gray-100 rounded-lg px-4 py-3">
                    <Spinner size="sm" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </Card>
    </div>
  )
}

