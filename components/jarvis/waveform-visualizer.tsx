'use client'

import { useEffect, useState } from 'react'
import { useJarvisStore } from '@/lib/store'

interface WaveformVisualizerProps {
  barCount?: number
}

export function WaveformVisualizer({ barCount = 20 }: WaveformVisualizerProps) {
  const { state, audioLevel } = useJarvisStore()
  const [bars, setBars] = useState<number[]>(Array(barCount).fill(0.1))
  
  useEffect(() => {
    if (state === 'idle') {
      setBars(Array(barCount).fill(0.1))
      return
    }
    
    const interval = setInterval(() => {
      setBars(prev => prev.map((_, i) => {
        if (state === 'listening' || state === 'speaking') {
          // Create wave pattern with audio level influence
          const baseHeight = 0.2 + audioLevel * 0.5
          const wave = Math.sin(Date.now() / 100 + i * 0.5) * 0.3
          return Math.max(0.1, Math.min(1, baseHeight + wave + Math.random() * 0.2))
        } else if (state === 'processing') {
          // Pulsing pattern for processing
          const pulse = Math.sin(Date.now() / 200 + i * 0.3) * 0.5 + 0.5
          return Math.max(0.1, pulse)
        }
        return 0.1
      }))
    }, 50)
    
    return () => clearInterval(interval)
  }, [state, audioLevel, barCount])
  
  const getBarColor = () => {
    switch (state) {
      case 'listening':
        return 'bg-primary'
      case 'processing':
        return 'bg-primary/80'
      case 'speaking':
        return 'bg-accent'
      default:
        return 'bg-muted-foreground/30'
    }
  }
  
  return (
    <div className="flex items-center justify-center gap-0.5 h-12 px-2">
      {bars.map((height, i) => (
        <div
          key={i}
          className={`w-1 rounded-full transition-all duration-75 ${getBarColor()}`}
          style={{
            height: `${height * 100}%`,
            opacity: state === 'idle' ? 0.3 : 0.8,
            boxShadow: state !== 'idle' 
              ? state === 'speaking' 
                ? '0 0 4px rgba(255, 170, 0, 0.5)' 
                : '0 0 4px rgba(0, 212, 255, 0.5)'
              : 'none'
          }}
        />
      ))}
    </div>
  )
}
