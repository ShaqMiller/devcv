import { NextResponse } from 'next/server'
import { renderToBuffer } from '@react-pdf/renderer'
import type { DocumentProps } from '@react-pdf/renderer'
import { createServerClient } from '@/lib/supabase/server'
import { ResumePDF } from '@/components/pdf/ResumePDF'
import type { Resume, Profile } from '@/types'
import React from 'react'

export async function GET() {
  const supabase = createServerClient()
  const { data: { session } } = await supabase.auth.getSession()

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const [resumeResult, profileResult] = await Promise.all([
    supabase.from('resumes').select('*').eq('user_id', session.user.id).single(),
    supabase.from('profiles').select('*').eq('id', session.user.id).single(),
  ])

  const profile = profileResult.data as Profile | null
  if (profile?.plan !== 'pro') {
    return NextResponse.json({ error: 'Pro plan required' }, { status: 403 })
  }

  const resume = resumeResult.data as Resume | null
  if (!resume) {
    return NextResponse.json({ error: 'Resume not found' }, { status: 404 })
  }

  const element = React.createElement(ResumePDF, { data: resume.content }) as unknown as React.ReactElement<DocumentProps>
  const buffer = await renderToBuffer(element)

  const slug = resume.slug || 'resume'
  return new Response(new Uint8Array(buffer), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${slug}.pdf"`,
    },
  })
}
