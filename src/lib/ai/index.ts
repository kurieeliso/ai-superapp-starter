import { HttpProvider } from './http-provider'
import { MockProvider } from './mock-provider'
import type { AIProvider } from './types'

export type { AIProvider, ChatMessage, ChatRole, StreamChatOptions } from './types'

let provider: AIProvider | null = null

/**
 * Returns the active AI provider. Defaults to the mock so the starter runs
 * with zero config; set `VITE_AI_PROVIDER=http` and `VITE_AI_ENDPOINT` to
 * point at your own streaming backend.
 */
export function getAIProvider(): AIProvider {
  if (provider) return provider

  const kind = import.meta.env.VITE_AI_PROVIDER ?? 'mock'
  if (kind === 'http') {
    const endpoint = import.meta.env.VITE_AI_ENDPOINT
    if (!endpoint) {
      throw new Error('VITE_AI_ENDPOINT is required when VITE_AI_PROVIDER=http')
    }
    provider = new HttpProvider(endpoint)
  } else {
    provider = new MockProvider()
  }

  return provider
}
