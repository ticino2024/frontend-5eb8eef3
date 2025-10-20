import axios from 'axios'

const AGENT_API_BASE_URL = import.meta.env.VITE_AGENT_API_URL || 'http://localhost:8001/api'

export interface AgentQueryRequest {
  query: string
  session_id: string
}

export interface AgentQueryResponse {
  response: string
  session_id: string
}

export interface AgentMessage {
  id: string
  content: string
  role: 'user' | 'agent'
  timestamp: string
}

export const agentApi = {
  query: async (request: AgentQueryRequest): Promise<AgentQueryResponse> => {
    const { data } = await axios.post<AgentQueryResponse>(
      `${AGENT_API_BASE_URL}/agent/query`,
      request
    )
    return data
  },

  clearSession: async (sessionId: string): Promise<void> => {
    await axios.post(`${AGENT_API_BASE_URL}/agent/clear-session`, {
      session_id: sessionId,
    })
  },
}

