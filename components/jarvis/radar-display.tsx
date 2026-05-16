'use client'

import { useJarvisStore } from '@/lib/store'

export function RadarDisplay() {
  const { state } = useJarvisStore()
  
  return (
    <div className="relative w-32 h-32">
      {/* Outer ring */}
      <div className="absolute inset-0 rounded-full border border-primary/30" />
      <div className="absolute inset-2 rounded-full border border-primary/20" />
      <div className="absolute inset-4 rounded-full border border-primary/10" />
      
      {/* Cross lines */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-full w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
      </div>
      
      {/* Sweep line */}
      <div 
        className={`absolute inset-0 origin-center ${state !== 'idle' ? 'animate-radar-sweep' : ''}`}
        style={{ animationDuration: state === 'processing' ? '1s' : '4s' }}
      >
        <div className="absolute top-1/2 left-1/2 w-1/2 h-0.5 origin-left bg-gradient-to-r from-primary to-transparent" />
      </div>
      
      {/* Center dot */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary animate-pulse" />
      
      {/* Blips */}
      {state === 'processing' && (
        <>
          <div className="absolute top-1/4 left-1/3 w-1.5 h-1.5 rounded-full bg-primary/60 animate-ping" />
          <div className="absolute top-2/3 right-1/4 w-1 h-1 rounded-full bg-primary/40 animate-ping" style={{ animationDelay: '0.5s' }} />
        </>
      )}
      
      {/* Glow effect */}
      <div className="absolute inset-0 rounded-full bg-primary/5 blur-md" />
    </div>
  )
}
