import { notFound } from 'next/navigation'
import { createServerClient } from '@/lib/supabase/server'
import { ResumePreview } from '@/components/editor/ResumePreview'
import type { ResumeData } from '@/types'

interface Props {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props) {
  return {
    title: `${params.slug} — DevCV`,
  }
}

export default async function PublicResumePage({ params }: Props) {
  const supabase = createServerClient()

  const { data: resume } = await supabase
    .from('resumes')
    .select('content, slug')
    .eq('slug', params.slug)
    .eq('is_public', true)
    .single()

  if (!resume) notFound()

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb', paddingTop: 40, paddingBottom: 60 }}>
      <div style={{
        textAlign: 'center', marginBottom: 24,
        fontFamily: 'system-ui, sans-serif', fontSize: 13, color: '#9ca3af',
      }}>
        Built with{' '}
        <a href="/" style={{ color: '#3b82f6', textDecoration: 'none', fontWeight: 600 }}>DevCV</a>
        {' '}— make yours free
      </div>
      <ResumePreview data={resume.content as ResumeData} isPro={true} />
    </div>
  )
}
