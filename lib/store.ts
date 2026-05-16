import { create } from 'zustand'

export type JarvisState = 'idle' | 'listening' | 'processing' | 'speaking'

export interface Message {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: Date
  metadata?: {
    searchResults?: SearchResult[]
    audioUrl?: string
  }
}

export interface SearchResult {
  title: string
  link: string
  snippet: string
  source?: string
}

export interface Conversation {
  id: string
  title: string
  messages: Message[]
  createdAt: Date
  updatedAt: Date
}

interface JarvisStore {
  // State
  state: JarvisState
  isListening: boolean
  isSpeaking: boolean
  currentTranscript: string
  audioLevel: number
  
  // Conversation
  conversations: Conversation[]
  currentConversationId: string | null
  messages: Message[]
  
  // Settings
  wakeWordEnabled: boolean
  voiceEnabled: boolean
  voiceId: string
  
  // Actions
  setState: (state: JarvisState) => void
  setIsListening: (isListening: boolean) => void
  setIsSpeaking: (isSpeaking: boolean) => void
  setCurrentTranscript: (transcript: string) => void
  setAudioLevel: (level: number) => void
  
  // Conversation actions
  setConversations: (conversations: Conversation[]) => void
  setCurrentConversationId: (id: string | null) => void
  addMessage: (message: Message) => void
  setMessages: (messages: Message[]) => void
  updateLastMessage: (content: string) => void
  clearMessages: () => void
  
  // Settings actions
  setWakeWordEnabled: (enabled: boolean) => void
  setVoiceEnabled: (enabled: boolean) => void
  setVoiceId: (id: string) => void
}

export const useJarvisStore = create<JarvisStore>((set) => ({
  // Initial state
  state: 'idle',
  isListening: false,
  isSpeaking: false,
  currentTranscript: '',
  audioLevel: 0,
  
  // Conversation
  conversations: [],
  currentConversationId: null,
  messages: [],
  
  // Settings
  wakeWordEnabled: true,
  voiceEnabled: true,
  voiceId: 'pNInz6obpgDQGcFmaJgB', // Default ElevenLabs voice
  
  // Actions
  setState: (state) => set({ state }),
  setIsListening: (isListening) => set({ isListening, state: isListening ? 'listening' : 'idle' }),
  setIsSpeaking: (isSpeaking) => set({ isSpeaking, state: isSpeaking ? 'speaking' : 'idle' }),
  setCurrentTranscript: (currentTranscript) => set({ currentTranscript }),
  setAudioLevel: (audioLevel) => set({ audioLevel }),
  
  // Conversation actions
  setConversations: (conversations) => set({ conversations }),
  setCurrentConversationId: (currentConversationId) => set({ currentConversationId }),
  addMessage: (message) => set((state) => ({ 
    messages: [...state.messages, message] 
  })),
  setMessages: (messages) => set({ messages }),
  updateLastMessage: (content) => set((state) => {
    const messages = [...state.messages]
    if (messages.length > 0 && messages[messages.length - 1].role === 'assistant') {
      messages[messages.length - 1] = {
        ...messages[messages.length - 1],
        content
      }
    }
    return { messages }
  }),
  clearMessages: () => set({ messages: [] }),
  
  // Settings actions
  setWakeWordEnabled: (wakeWordEnabled) => set({ wakeWordEnabled }),
  setVoiceEnabled: (voiceEnabled) => set({ voiceEnabled }),
  setVoiceId: (voiceId) => set({ voiceId }),
}))
