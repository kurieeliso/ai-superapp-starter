import { useEffect, useRef } from 'react'
import { Sparkles, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MessageBubble } from './MessageBubble'
import { ChatComposer } from './ChatComposer'
import { useChat } from './useChat'

const SUGGESTIONS = [
  'Explain how this starter streams AI responses',
  'Write a haiku about shipping software',
  'How would you structure a cross-platform app?',
  'Give me three ideas for an AI side project',
]

export function ChatView() {
  const { messages, isStreaming, send, stop, clear } = useChat()
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const empty = messages.length === 0

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Sparkles className="size-4" />
          </div>
          <span className="font-semibold">AI Chat</span>
        </div>
        {!empty && (
          <Button variant="ghost" size="sm" onClick={clear}>
            <Trash2 className="size-4" />
            New chat
          </Button>
        )}
      </header>

      <div className="flex-1 overflow-y-auto">
        {empty ? (
          <div className="mx-auto flex h-full max-w-3xl flex-col items-center justify-center gap-6 px-4 text-center">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <Sparkles className="size-7" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold">How can I help you today?</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Streaming chat, ready to wire to any provider.
              </p>
            </div>
            <div className="grid w-full gap-2 sm:grid-cols-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="rounded-xl border border-border bg-card p-3 text-left text-sm transition-colors hover:bg-accent"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-auto flex max-w-3xl flex-col gap-5 px-4 py-6">
            {messages.map((m, i) => (
              <MessageBubble
                key={m.id}
                message={m}
                streaming={isStreaming && i === messages.length - 1}
              />
            ))}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      <ChatComposer onSend={send} onStop={stop} isStreaming={isStreaming} />
    </div>
  )
}
