import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Mail, ArrowLeft } from 'lucide-react'

export default function SignUpSuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 grid-pattern">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
      </div>
      
      <div className="relative w-full max-w-md text-center">
        {/* Success icon */}
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
          <Mail className="w-10 h-10 text-primary" />
        </div>
        
        <h1 className="text-2xl font-mono font-bold tracking-wider text-primary text-glow-sm mb-2">
          VERIFICATION REQUIRED
        </h1>
        
        <div className="glass-strong rounded-xl p-6 box-glow mt-6">
          <div className="space-y-4">
            <p className="text-sm text-foreground font-mono">
              A verification link has been transmitted to your email address.
            </p>
            
            <p className="text-sm text-muted-foreground font-mono">
              Please check your inbox and click the verification link to complete your operator registration.
            </p>
            
            <div className="p-4 rounded-lg bg-secondary/30 border border-primary/20">
              <p className="text-xs text-muted-foreground font-mono">
                The verification link will expire in 24 hours. If you do not receive the email, check your spam folder or request a new link.
              </p>
            </div>
          </div>
        </div>
        
        <div className="mt-6">
          <Link href="/auth/login">
            <Button variant="ghost" className="font-mono text-primary hover:text-primary/80">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Return to Login
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
