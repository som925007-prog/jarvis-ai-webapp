'use client'

import { useCallback, useRef, useState } from 'react'
import { useJarvisStore } from '@/lib/store'

export function useTextToSpeech() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const { setIsSpeaking, voiceId, voiceEnabled } = useJarvisStore()
  
  const speak = useCallback(async (text: string) => {
    if (!voiceEnabled || !text.trim()) {
      return
    }
    
    setIsLoading(true)
    setError(null)
    
    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, voiceId })
      })
      
      if (!response.ok) {
        throw new Error('Failed to generate speech')
      }
      
      const audioBlob = await response.blob()
      const audioUrl = URL.createObjectURL(audioBlob)
      
      // Stop any existing audio
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
      
      const audio = new Audio(audioUrl)
      audioRef.current = audio
      
      audio.onplay = () => {
        setIsSpeaking(true)
      }
      
      audio.onended = () => {
        setIsSpeaking(false)
        URL.revokeObjectURL(audioUrl)
        audioRef.current = null
      }
      
      audio.onerror = () => {
        setError('Failed to play audio')
        setIsSpeaking(false)
        URL.revokeObjectURL(audioUrl)
        audioRef.current = null
      }
      
      await audio.play()
    } catch (err) {
      console.error('TTS error:', err)
      setError(err instanceof Error ? err.message : 'TTS failed')
      setIsSpeaking(false)
    } finally {
      setIsLoading(false)
    }
  }, [voiceEnabled, voiceId, setIsSpeaking])
  
  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
    setIsSpeaking(false)
  }, [setIsSpeaking])
  
  return {
    speak,
    stop,
    isLoading,
    error
  }
}
