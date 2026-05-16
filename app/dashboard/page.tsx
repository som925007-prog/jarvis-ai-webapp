import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { JarvisInterface } from '@/components/jarvis/jarvis-interface'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/auth/login')
  }
  
  return <JarvisInterface />
}
