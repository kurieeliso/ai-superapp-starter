export type ChatRole = 'system' | 'user' | 'assistant'

export interface ChatMessage {
  id: string
  role: ChatRole
  content: string
  /** Unix ms. */
  createdAt: number
}

export interface StreamChatOptions {
  model?: string
  signal?: AbortSignal
}

/**
 * Provider-agnostic chat interface. Implement this once per backend
 * (mock, your own edge function, a hosted gateway) and the UI never changes.
 *
 * `streamChat` yields incremental text deltas (tokens/words), not whole
 * messages, so the UI can render the response as it arrives.
 */
export interface AIProvider {
  readonly id: string
  readonly defaultModel: string
  streamChat(
    messages: ChatMessage[],
    options?: StreamChatOptions,
  ): AsyncIterable<string>
}
