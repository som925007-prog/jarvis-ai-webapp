'use client'

import { useEffect, useState } from 'react'
import { useJarvisStore } from '@/lib/store'

export function HUDPanels() {
  const { state, messages } = useJarvisStore()
  const [time, setTime] = useState<string>('')
  const [date, setDate] = useState<string>('')
  
  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setTime(now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit',
        hour12: false 
      }))
      setDate(now.toLocaleDateString('en-US', { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric' 
      }))
    }
    
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])
  
  const getSystemStatus = () => {
    switch (state) {
      case 'listening': return { label: 'VOICE CAPTURE', color: 'text-primary' }
      case 'processing': return { label: 'COMPUTING', color: 'text-primary animate-pulse' }
      case 'speaking': return { label: 'AUDIO OUTPUT', color: 'text-accent' }
      default: return { label: 'NOMINAL', color: 'text-muted-foreground' }
    }
  }
  
  const systemStatus = getSystemStatus()
  
  return (
    <div className="space-y-3">
      {/* Time Panel */}
      <div className="glass rounded-lg p-3 box-glow">
        <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground block mb-1">
          System Time
        </span>
        <div className="text-2xl font-mono font-bold text-primary text-glow-sm">
          {time || '--:--:--'}
        </div>
        <div className="text-xs font-mono text-muted-foreground">
          {date || '---'}
        </div>
      </div>
      
      {/* System Status */}
      <div className="glass rounded-lg p-3 box-glow">
        <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground block mb-2">
          System Status
        </span>
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono text-muted-foreground">CPU</span>
            <div className="flex items-center gap-2">
              <div className="w-16 h-1.5 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary rounded-full transition-all duration-500"
                  style={{ 
                    width: state === 'processing' ? '85%' : state === 'listening' ? '45%' : '15%' 
                  }}
                />
              </div>
              <span className="text-[10px] font-mono text-primary w-8 text-right">
                {state === 'processing' ? '85%' : state === 'listening' ? '45%' : '15%'}
              </span>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono text-muted-foreground">MEM</span>
            <div className="flex items-center gap-2">
              <div className="w-16 h-1.5 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(30 + messages.length * 5, 70)}%` }}
                />
              </div>
              <span className="text-[10px] font-mono text-primary w-8 text-right">
                {Math.min(30 + messages.length * 5, 70)}%
              </span>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono text-muted-foreground">NET</span>
            <div className="flex items-center gap-2">
              <div className="w-16 h-1.5 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full bg-accent rounded-full transition-all duration-500"
                  style={{ width: state === 'processing' ? '90%' : '25%' }}
                />
              </div>
              <span className="text-[10px] font-mono text-accent w-8 text-right">
                {state === 'processing' ? '90%' : '25%'}
              </span>
            </div>
          </div>
        </div>
        
        <div className="mt-3 pt-2 border-t border-primary/20">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-muted-foreground">STATUS</span>
            <span className={`text-[10px] font-mono ${systemStatus.color}`}>
              {systemStatus.label}
            </span>
          </div>
        </div>
      </div>
      
      {/* Quick Stats */}
      <div className="glass rounded-lg p-3 box-glow">
        <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground block mb-2">
          Session Stats
        </span>
        <div className="grid grid-cols-2 gap-2">
          <div className="text-center p-2 bg-secondary/30 rounded">
            <div className="text-lg font-mono font-bold text-primary">
              {messages.filter(m => m.role === 'user').length}
            </div>
            <div className="text-[9px] font-mono text-muted-foreground">QUERIES</div>
          </div>
          <div className="text-center p-2 bg-secondary/30 rounded">
            <div className="text-lg font-mono font-bold text-primary">
              {messages.filter(m => m.role === 'assistant').length}
            </div>
            <div className="text-[9px] font-mono text-muted-foreground">RESPONSES</div>
          </div>
        </div>
      </div>
    </div>
  )
}
