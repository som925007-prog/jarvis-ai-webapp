'use client'

import { useRef, useEffect } from 'react'
import { useJarvisStore, type Message as MessageType } from '@/lib/store'
import { cn } from '@/lib/utils'

function Message({ message }: { message: MessageType }) {
  const isUser = message.role === 'user'
  
  return (
    <div className={cn(
      'flex gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300',
      isUser ? 'justify-end' : 'justify-start'
    )}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
          <span className="text-primary text-xs font-bold">J</span>
        </div>
      )}
      
      <div className={cn(
        'max-w-[80%] rounded-lg px-4 py-3 font-mono text-sm',
        isUser 
          ? 'bg-secondary/50 border border-secondary text-secondary-foreground' 
          : 'glass border-primary/20 text-foreground'
      )}>
        <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
        
        {/* Search results if present */}
        {message.metadata?.searchResults && message.metadata.searchResults.length > 0 && (
          <div className="mt-3 pt-3 border-t border-primary/20 space-y-2">
            <span className="text-xs text-muted-foreground uppercase tracking-wider">Sources</span>
            {message.metadata.searchResults.slice(0, 3).map((result, i) => (
              <a
                key={i}
                href={result.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-xs text-primary hover:text-primary/80 truncate"
              >
                {result.title}
              </a>
            ))}
          </div>
        )}
        
        <span className="block mt-2 text-[10px] text-muted-foreground">
          {new Date(message.timestamp).toLocaleTimeString()}
        </span>
      </div>
      
      {isUser && (
        <div className="w-8 h-8 rounded-full bg-secondary border border-border flex items-center justify-center shrink-0">
          <span className="text-secondary-foreground text-xs font-bold">U</span>
        </div>
      )}
    </div>
  )
}

function TypingIndicator() {
  return (
    <div className="flex gap-3 justify-start">
      <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
        <span className="text-primary text-xs font-bold">J</span>
      </div>
      <div className="glass border-primary/20 rounded-lg px-4 py-3">
        <div className="flex gap-1">
          <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  )
}

export function ChatConsole() {
  const { messages, state, currentTranscript } = useJarvisStore()
  const scrollRef = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, currentTranscript])
  
  return (
    <div className="glass-strong rounded-xl overflow-hidden flex flex-col h-full box-glow">
      {/* Header */}
      <div className="px-4 py-3 border-b border-primary/20 bg-secondary/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-wider text-primary">
              Communication Log
            </span>
          </div>
          <span className="text-[10px] font-mono text-muted-foreground">
            {messages.length} messages
          </span>
        </div>
      </div>
      
      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4"
      >
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
              <span className="text-2xl text-primary">J</span>
            </div>
            <p className="text-sm text-muted-foreground font-mono">
              Systems online. Ready to assist.
            </p>
            <p className="text-xs text-muted-foreground/60 font-mono mt-1">
              Say &quot;Hey JARVIS&quot; or type a message
            </p>
          </div>
        ) : (
          messages.map((message) => (
            <Message key={message.id} message={message} />
          ))
        )}
        
        {/* Current transcript while listening */}
        {state === 'listening' && currentTranscript && (
          <div className="flex gap-3 justify-end opacity-70">
            <div className="max-w-[80%] rounded-lg px-4 py-3 bg-secondary/30 border border-dashed border-secondary">
              <p className="font-mono text-sm text-secondary-foreground">{currentTranscript}</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-secondary border border-border flex items-center justify-center shrink-0">
              <span className="text-secondary-foreground text-xs font-bold">U</span>
            </div>
          </div>
        )}
        
        {/* Typing indicator while processing */}
        {state === 'processing' && <TypingIndicator />}
      </div>
    </div>
  )
}
