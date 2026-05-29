import type { AIProvider, ChatMessage, StreamChatOptions } from './types'

const CANNED_REPLIES = [
  "Here's how I'd approach that. First, break the problem into the smallest piece that can be verified on its own, then build outward from there — it keeps feedback loops tight and makes debugging far easier.",
  'Good question. The short version: it depends on your constraints, but a sensible default is to start simple, measure, and only add complexity once the data tells you it is needed.',
  "I can help with that. Let's walk through it step by step so the reasoning is clear and you can adapt it to your own case rather than copying it blindly.",
  'That is a common pattern. The trick is to separate the concern that changes often from the one that stays stable, so each can evolve at its own pace.',
]

function pickReply(messages: ChatMessage[]): string {
  const lastUser = [...messages].reverse().find((m) => m.role === 'user')
  const seed = (lastUser?.content.length ?? 0) % CANNED_REPLIES.length
  return CANNED_REPLIES[seed]
}

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

/**
 * Simulates token streaming with no backend so the chat UI works out of the
 * box. Swap this for a real provider via `VITE_AI_PROVIDER`.
 */
export class MockProvider implements AIProvider {
  readonly id = 'mock'
  readonly defaultModel = 'mock-1'

  async *streamChat(
    messages: ChatMessage[],
    options?: StreamChatOptions,
  ): AsyncIterable<string> {
    const reply = pickReply(messages)
    const words = reply.split(' ')
    await delay(300)
    for (const word of words) {
      if (options?.signal?.aborted) return
      await delay(30 + Math.random() * 50)
      yield word + ' '
    }
  }
}
