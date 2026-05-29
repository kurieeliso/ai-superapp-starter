import { useCallback, useRef, useState } from 'react'
import { getAIProvider, type ChatMessage } from '@/lib/ai'

function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}

export function useChat(initial: ChatMessage[] = []) {
  const [messages, setMessages] = useState<ChatMessage[]>(initial)
  const [isStreaming, setIsStreaming] = useState(false)
  const abortRef = useRef<AbortController | null>(null)

  const stop = useCallback(() => {
    abortRef.current?.abort()
  }, [])

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim()
      if (!trimmed || isStreaming) return

      const userMsg: ChatMessage = {
        id: uid(),
        role: 'user',
        content: trimmed,
        createdAt: Date.now(),
      }
      const assistantMsg: ChatMessage = {
        id: uid(),
        role: 'assistant',
        content: '',
        createdAt: Date.now(),
      }

      const history = [...messages, userMsg]
      setMessages([...history, assistantMsg])
      setIsStreaming(true)

      const controller = new AbortController()
      abortRef.current = controller

      try {
        const stream = getAIProvider().streamChat(history, {
          signal: controller.signal,
        })
        for await (const delta of stream) {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsg.id
                ? { ...m, content: m.content + delta }
                : m,
            ),
          )
        }
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Something went wrong.'
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMsg.id
              ? { ...m, content: m.content || `⚠️ ${message}` }
              : m,
          ),
        )
      } finally {
        setIsStreaming(false)
        abortRef.current = null
      }
    },
    [messages, isStreaming],
  )

  const clear = useCallback(() => {
    stop()
    setMessages([])
  }, [stop])

  return { messages, isStreaming, send, stop, clear }
}
