'use client'

import { useJarvisStore } from '@/lib/store'

export function StatusIndicator() {
  const { state, isListening, isSpeaking } = useJarvisStore()
  
  const getStatusText = () => {
    switch (state) {
      case 'listening':
        return 'LISTENING...'
      case 'processing':
        return 'PROCESSING...'
      case 'speaking':
        return 'SPEAKING...'
      default:
        return 'STANDBY'
    }
  }
  
  const getStatusColor = () => {
    switch (state) {
      case 'listening':
        return 'text-primary'
      case 'processing':
        return 'text-primary animate-pulse'
      case 'speaking':
        return 'text-accent'
      default:
        return 'text-muted-foreground'
    }
  }
  
  return (
    <div className="glass rounded-lg px-4 py-2 box-glow">
      <div className="flex items-center gap-3">
        {/* Status dot */}
        <div className="relative">
          <div 
            className={`w-3 h-3 rounded-full ${
              state === 'idle' 
                ? 'bg-muted-foreground' 
                : state === 'speaking' 
                  ? 'bg-accent' 
                  : 'bg-primary'
            }`}
          />
          {state !== 'idle' && (
            <div 
              className={`absolute inset-0 rounded-full animate-ping ${
                state === 'speaking' ? 'bg-accent' : 'bg-primary'
              }`}
            />
          )}
        </div>
        
        {/* Status text */}
        <div className="flex flex-col">
          <span className={`text-xs font-mono uppercase tracking-wider ${getStatusColor()}`}>
            {getStatusText()}
          </span>
          <span className="text-[10px] text-muted-foreground font-mono">
            JARVIS v1.0
          </span>
        </div>
      </div>
    </div>
  )
}
