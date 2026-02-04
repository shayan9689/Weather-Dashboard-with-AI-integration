const CHATBOT_API_URL = 'https://weather-app-chat-bot.vercel.app/api/weather-chat'

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface ChatbotResponse {
  reply: string
}

export interface ChatbotError {
  error: string
}

export async function sendChatMessage(
  messages: ChatMessage[]
): Promise<ChatbotResponse> {
  try {
    const response = await fetch(CHATBOT_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ messages }),
    })

    if (!response.ok) {
      const errorData: ChatbotError = await response.json().catch(() => ({
        error: 'Failed to get response from chatbot',
      }))
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`)
    }

    const data: ChatbotResponse = await response.json()
    return data
  } catch (error) {
    if (error instanceof Error) {
      throw error
    }
    throw new Error('Failed to connect to chatbot service')
  }
}
