'use client'

import { useCallback, useEffect } from 'react'
import { useChat } from '@ai-sdk/react'
import { DefaultChatTransport, type UIMessage } from 'ai'
import { HolographicOrb } from './holographic-orb'
import { ChatConsole } from './chat-console'
import { CommandInput } from './command-input'
import { StatusIndicator } from './status-indicator'
import { RadarDisplay } from './radar-display'
import { WaveformVisualizer } from './waveform-visualizer'
import { HUDPanels } from './hud-panels'
import { useJarvisStore, type Message } from '@/lib/store'
import { useTextToSpeech } from '@/hooks/use-text-to-speech'

function getUIMessageText(msg: UIMessage): string {
  if (!msg.parts || !Array.isArray(msg.parts)) return ''
  return msg.parts
    .filter((p): p is { type: 'text'; text: string } => p.type === 'text')
    .map((p) => p.text)
    .join('')
}

export function JarvisInterface() {
  const { 
    setState, 
    setMessages, 
    voiceEnabled,
    state
  } = useJarvisStore()
  
  const { speak } = useTextToSpeech()
  
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: '/api/chat' }),
    onFinish: (message) => {
      // Speak the response if voice is enabled
      if (voiceEnabled && message.role === 'assistant') {
        const text = getUIMessageText(message)
        if (text) {
          speak(text)
        }
      }
    }
  })
  
  // Sync AI SDK messages with our store
  useEffect(() => {
    const storeMessages: Message[] = messages.map(msg => ({
      id: msg.id,
      role: msg.role as 'user' | 'assistant' | 'system',
      content: getUIMessageText(msg),
      timestamp: new Date(),
    }))
    setMessages(storeMessages)
  }, [messages, setMessages])
  
  // Update state based on chat status
  useEffect(() => {
    if (status === 'streaming' || status === 'submitted') {
      setState('processing')
    } else if (state !== 'speaking' && state !== 'listening') {
      setState('idle')
    }
  }, [status, state, setState])
  
  const handleSubmit = useCallback((text: string) => {
    sendMessage({ text })
  }, [sendMessage])
  
  const isProcessing = status === 'streaming' || status === 'submitted'
  
  return (
    <div className="relative w-full h-screen overflow-hidden bg-background grid-pattern">
      {/* Scan line effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent animate-scan-line" />
      </div>
      
      {/* Main content grid */}
      <div className="relative z-10 h-full flex flex-col lg:flex-row gap-4 p-4">
        {/* Left sidebar - Status & Radar */}
        <div className="hidden lg:flex flex-col gap-4 w-48 shrink-0">
          <StatusIndicator />
          <div className="glass rounded-xl p-4 flex items-center justify-center box-glow">
            <RadarDisplay />
          </div>
          <div className="glass rounded-xl p-4 box-glow">
            <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-2 block">
              Audio Signal
            </span>
            <WaveformVisualizer barCount={12} />
          </div>
          <HUDPanels />
        </div>
        
        {/* Center - Holographic Orb */}
        <div className="flex-1 flex flex-col min-h-0">
          {/* Mobile status bar */}
          <div className="lg:hidden flex items-center justify-between mb-4">
            <StatusIndicator />
            <div className="glass rounded-lg px-3 py-1.5">
              <WaveformVisualizer barCount={8} />
            </div>
          </div>
          
          {/* Orb container */}
          <div className="flex-1 min-h-[300px] lg:min-h-0 relative">
            <HolographicOrb />
            
            {/* JARVIS label */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
              <div className="glass rounded-lg px-6 py-2 text-center">
                <h1 className="text-xl font-mono font-bold tracking-[0.3em] text-primary text-glow-sm">
                  J.A.R.V.I.S.
                </h1>
                <p className="text-[10px] font-mono text-muted-foreground">
                  Just A Rather Very Intelligent System
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right sidebar - Chat Console */}
        <div className="flex flex-col gap-4 w-full lg:w-96 shrink-0 min-h-0">
          <div className="flex-1 min-h-[200px] lg:min-h-0">
            <ChatConsole />
          </div>
          <CommandInput 
            onSubmit={handleSubmit} 
            disabled={isProcessing} 
          />
        </div>
      </div>
      
      {/* Corner decorations */}
      <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-primary/20 rounded-tl-3xl pointer-events-none" />
      <div className="absolute top-0 right-0 w-32 h-32 border-r-2 border-t-2 border-primary/20 rounded-tr-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 border-l-2 border-b-2 border-primary/20 rounded-bl-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-primary/20 rounded-br-3xl pointer-events-none" />
    </div>
  )
}
