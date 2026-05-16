import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Mic, Brain, Search, Shield } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-hidden grid-pattern">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-primary/10 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-primary/5 rounded-full" />
      </div>
      
      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between p-6">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
            <span className="text-lg font-bold text-primary">J</span>
          </div>
          <span className="font-mono font-bold tracking-wider text-primary">J.A.R.V.I.S.</span>
        </div>
        <Link href="/auth/login">
          <Button variant="ghost" className="font-mono text-muted-foreground hover:text-primary">
            Access System
          </Button>
        </Link>
      </nav>
      
      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-100px)] px-6 text-center">
        {/* Main title */}
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl font-mono font-bold tracking-[0.2em] text-primary text-glow mb-4">
            J.A.R.V.I.S.
          </h1>
          <p className="text-lg md:text-xl font-mono text-muted-foreground tracking-wider">
            Just A Rather Very Intelligent System
          </p>
        </div>
        
        {/* Animated orb placeholder */}
        <div className="relative w-48 h-48 mb-12">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 animate-pulse-glow" />
          <div className="absolute inset-4 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 animate-pulse-glow" style={{ animationDelay: '0.5s' }} />
          <div className="absolute inset-8 rounded-full bg-gradient-to-br from-primary/40 to-primary/20 animate-pulse-glow" style={{ animationDelay: '1s' }} />
          <div className="absolute inset-12 rounded-full bg-primary/50 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full bg-primary animate-ping" />
          </div>
          {/* Orbital ring */}
          <div className="absolute inset-0 rounded-full border border-primary/30 animate-radar-sweep" style={{ animationDuration: '8s' }}>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary" />
          </div>
        </div>
        
        {/* Description */}
        <p className="max-w-2xl text-base md:text-lg text-muted-foreground font-mono mb-8 leading-relaxed">
          Your personal AI assistant powered by advanced language models. 
          Experience voice interaction, real-time web search, and intelligent 
          conversation in a futuristic interface.
        </p>
        
        {/* CTA Button */}
        <Link href="/auth/sign-up">
          <Button size="lg" className="font-mono uppercase tracking-wider bg-primary hover:bg-primary/90 group">
            Initialize System
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </Link>
        
        {/* Feature grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mt-16 max-w-4xl">
          <div className="glass rounded-xl p-4 text-center box-glow">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3">
              <Mic className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-mono text-sm font-bold text-foreground mb-1">Voice Control</h3>
            <p className="text-xs text-muted-foreground font-mono">Natural voice commands</p>
          </div>
          
          <div className="glass rounded-xl p-4 text-center box-glow">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3">
              <Brain className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-mono text-sm font-bold text-foreground mb-1">AI Powered</h3>
            <p className="text-xs text-muted-foreground font-mono">GPT-4 intelligence</p>
          </div>
          
          <div className="glass rounded-xl p-4 text-center box-glow">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3">
              <Search className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-mono text-sm font-bold text-foreground mb-1">Web Search</h3>
            <p className="text-xs text-muted-foreground font-mono">Real-time information</p>
          </div>
          
          <div className="glass rounded-xl p-4 text-center box-glow">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-mono text-sm font-bold text-foreground mb-1">Secure</h3>
            <p className="text-xs text-muted-foreground font-mono">Protected sessions</p>
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="relative z-10 py-6 text-center">
        <p className="text-[10px] text-muted-foreground/60 font-mono">
          Stark Industries AI Division &copy; {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  )
}
