/**
 * AI Settings and Chat Logic
 */

export interface AISettings {
  provider: 'openrouter' | 'custom'
  apiKey: string
  customUrl?: string
  model: string
}

export interface Message {
  role: 'user' | 'assistant' | 'system'
  content: string
}

const AI_SETTINGS_KEY = 'ai-settings'

/**
 * Get AI settings from localStorage
 */
export function getAISettings(): AISettings | null {
  if (typeof window === 'undefined') return null
  const stored = window.localStorage.getItem(AI_SETTINGS_KEY)
  if (!stored) return null
  try {
    return JSON.parse(stored)
  } catch {
    return null
  }
}

/**
 * Save AI settings to localStorage
 */
export function saveAISettings(settings: AISettings): void {
  localStorage.setItem(AI_SETTINGS_KEY, JSON.stringify(settings))
}

/**
 * Check if AI is configured
 */
export function isAIConfigured(): boolean {
  const settings = getAISettings()
  return !!(settings?.apiKey && settings?.model)
}

/**
 * Send a message to the AI
 */
export async function sendMessage(
  messages: Message[],
  settings?: AISettings
): Promise<string> {
  const aiSettings = settings || getAISettings()
  
  if (!aiSettings) {
    throw new Error('AI settings not configured')
  }

  if (!aiSettings.apiKey) {
    throw new Error('API key not configured')
  }

  const url = aiSettings.provider === 'openrouter'
    ? 'https://openrouter.ai/api/v1/chat/completions'
    : aiSettings.customUrl || ''

  if (!url) {
    throw new Error('API URL not configured')
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${aiSettings.apiKey}`,
      ...(aiSettings.provider === 'openrouter' && {
        'HTTP-Referer': window.location.origin,
        'X-Title': 'Karo Dashboard',
      }),
    },
    body: JSON.stringify({
      model: aiSettings.model,
      messages,
    }),
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`API error: ${response.status} - ${error}`)
  }

  const data = await response.json()
  return data.choices[0]?.message?.content || 'No response from AI'
}

/**
 * Available AI models for OpenRouter
 */
export const OPENROUTER_MODELS = [
  { value: 'openai/gpt-4-turbo-preview', label: 'GPT-4 Turbo' },
  { value: 'openai/gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
  { value: 'anthropic/claude-3-opus', label: 'Claude 3 Opus' },
  { value: 'anthropic/claude-3-sonnet', label: 'Claude 3 Sonnet' },
  { value: 'google/gemini-pro', label: 'Gemini Pro' },
  { value: 'meta-llama/llama-2-70b-chat', label: 'Llama 2 70B' },
]
