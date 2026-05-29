import type { AIProvider, ChatMessage, StreamChatOptions } from './types'

/**
 * Talks to your own streaming endpoint (e.g. a Supabase Edge Function that
 * proxies Anthropic/OpenAI so your API key never ships to the client).
 *
 * Expects the endpoint to stream Server-Sent Events where each `data:` line is
 * a JSON object `{ "delta": "..." }`, terminated by `data: [DONE]`.
 */
export class HttpProvider implements AIProvider {
  readonly id = 'http'
  readonly defaultModel: string
  private readonly endpoint: string

  constructor(endpoint: string, defaultModel = 'claude-sonnet-4-6') {
    this.endpoint = endpoint
    this.defaultModel = defaultModel
  }

  async *streamChat(
    messages: ChatMessage[],
    options?: StreamChatOptions,
  ): AsyncIterable<string> {
    const res = await fetch(this.endpoint, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        model: options?.model ?? this.defaultModel,
        messages: messages.map(({ role, content }) => ({ role, content })),
      }),
      signal: options?.signal,
    })

    if (!res.ok || !res.body) {
      throw new Error(`AI request failed: ${res.status} ${res.statusText}`)
    }

    const reader = res.body.getReader()
    const decoder = new TextDecoder()
    let buffer = ''

    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      buffer += decoder.decode(value, { stream: true })

      const lines = buffer.split('\n')
      buffer = lines.pop() ?? ''

      for (const line of lines) {
        const trimmed = line.trim()
        if (!trimmed.startsWith('data:')) continue
        const data = trimmed.slice(5).trim()
        if (data === '[DONE]') return
        try {
          const parsed = JSON.parse(data) as { delta?: string }
          if (parsed.delta) yield parsed.delta
        } catch {
          // ignore keep-alive / malformed lines
        }
      }
    }
  }
}
