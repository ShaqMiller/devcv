// app/editor/page.tsx
import { redirect } from 'next/navigation'
import { createServerClient } from '@/lib/supabase/server'
import { ResumeEditor } from '@/components/editor/ResumeEditor'
import type { Resume, Profile } from '@/types'

export default async function EditorPage({
  searchParams,
}: {
  searchParams: { imported?: string; upgraded?: string; error?: string }
}) {
  const supabase = createServerClient()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) redirect('/login')

  // Load resume + profile in parallel
  const [resumeResult, profileResult] = await Promise.all([
    supabase
      .from('resumes')
      .select('*')
      .eq('user_id', session.user.id)
      .single(),
    supabase
      .from('profiles')
      .select('*')
      .eq('id', session.user.id)
      .single(),
  ])

  const resume = resumeResult.data as Resume | null
  const profile = profileResult.data as Profile | null

  return (
    <ResumeEditor
      initialResume={resume}
      profile={profile}
      justImported={searchParams.imported === 'true'}
      justUpgraded={searchParams.upgraded === 'true'}
    />
  )
}
