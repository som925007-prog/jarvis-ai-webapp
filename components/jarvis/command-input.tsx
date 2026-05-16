'use client'

import { useState, useRef, useEffect } from 'react'
import { Mic, MicOff, Send, Square } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useJarvisStore } from '@/lib/store'
import { useVoiceRecognition } from '@/hooks/use-voice-recognition'
import { cn } from '@/lib/utils'

interface CommandInputProps {
  onSubmit: (message: string) => void
  disabled?: boolean
}

export function CommandInput({ onSubmit, disabled }: CommandInputProps) {
  const [input, setInput] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const { state, currentTranscript, isListening } = useJarvisStore()
  const { isSupported, startListening, stopListening, getTranscript } = useVoiceRecognition()
  
  // Auto-submit when voice recognition produces final result
  useEffect(() => {
    if (!isListening && currentTranscript && currentTranscript.length > 3) {
      const transcript = getTranscript()
      if (transcript) {
        handleSubmit(transcript)
      }
    }
  }, [isListening])
  
  const handleSubmit = (text?: string) => {
    const message = text || input
    if (!message.trim() || disabled) return
    
    onSubmit(message.trim())
    setInput('')
  }
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }
  
  const toggleVoice = () => {
    if (isListening) {
      stopListening()
    } else {
      startListening()
    }
  }
  
  const isProcessing = state === 'processing' || state === 'speaking'
  
  return (
    <div className="glass-strong rounded-xl p-3 box-glow">
      <div className="flex items-center gap-3">
        {/* Voice button */}
        {isSupported && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={toggleVoice}
            disabled={isProcessing}
            className={cn(
              'shrink-0 rounded-full w-10 h-10 transition-all',
              isListening 
                ? 'bg-primary/20 text-primary hover:bg-primary/30' 
                : 'text-muted-foreground hover:text-primary hover:bg-primary/10'
            )}
          >
            {isListening ? (
              <MicOff className="h-5 w-5" />
            ) : (
              <Mic className="h-5 w-5" />
            )}
          </Button>
        )}
        
        {/* Input field */}
        <div className="flex-1 relative">
          <input
            ref={inputRef}
            type="text"
            value={isListening ? currentTranscript : input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={isListening ? 'Listening...' : 'Enter command...'}
            disabled={disabled || isListening || isProcessing}
            className={cn(
              'w-full bg-transparent border-none outline-none font-mono text-sm',
              'text-foreground placeholder:text-muted-foreground',
              'focus:ring-0',
              isListening && 'text-primary'
            )}
          />
          
          {/* Animated underline */}
          <div className={cn(
            'absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent',
            'transition-opacity duration-300',
            (isListening || inputRef.current === document.activeElement) ? 'opacity-100' : 'opacity-30'
          )} />
        </div>
        
        {/* Submit/Stop button */}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => isProcessing ? undefined : handleSubmit()}
          disabled={(!input.trim() && !isListening) || disabled}
          className={cn(
            'shrink-0 rounded-full w-10 h-10 transition-all',
            isProcessing
              ? 'text-accent hover:bg-accent/10'
              : 'text-primary hover:bg-primary/10'
          )}
        >
          {isProcessing ? (
            <Square className="h-4 w-4" />
          ) : (
            <Send className="h-4 w-4" />
          )}
        </Button>
      </div>
      
      {/* Status text */}
      <div className="mt-2 flex items-center justify-between text-[10px] font-mono text-muted-foreground">
        <span>
          {isListening 
            ? 'Say "Hey JARVIS" or speak your command' 
            : 'Press Enter to send or click mic for voice'
          }
        </span>
        {isSupported && (
          <span className={cn(
            'flex items-center gap-1',
            isListening && 'text-primary'
          )}>
            <span className={cn(
              'w-1.5 h-1.5 rounded-full',
              isListening ? 'bg-primary animate-pulse' : 'bg-muted-foreground/50'
            )} />
            {isListening ? 'Voice Active' : 'Voice Ready'}
          </span>
        )}
      </div>
    </div>
  )
}
