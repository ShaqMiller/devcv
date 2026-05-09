// GET /api/github/callback
import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase/server'
import { buildResumeFromGitHub } from '@/lib/github'
import type { GitHubUser, GitHubRepo } from '@/types'

export async function GET(req: NextRequest) {
  const code = new URL(req.url).searchParams.get('code')
  if (!code) return NextResponse.redirect(new URL('/editor?error=github_denied', req.url))

  // 1. Exchange code for access token
  const tokenRes = await fetch('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({
      client_id: process.env.GITHUB_CLIENT_ID,
      client_secret: process.env.GITHUB_CLIENT_SECRET,
      code,
    }),
  })
  const { access_token, error } = await tokenRes.json()
  if (error || !access_token) {
    return NextResponse.redirect(new URL('/editor?error=github_token', req.url))
  }

  const ghHeaders = { Authorization: `Bearer ${access_token}` }

  // 2. Fetch user + repos in parallel
  const [user, repos]: [GitHubUser, GitHubRepo[]] = await Promise.all([
    fetch('https://api.github.com/user', { headers: ghHeaders }).then((r) => r.json()),
    fetch('https://api.github.com/user/repos?sort=pushed&per_page=30', {
      headers: ghHeaders,
    }).then((r) => r.json()),
  ])

  // 3. Transform into resume data
  const importedData = buildResumeFromGitHub(user, repos)

  // 4. Save to Supabase (upsert — merge with existing resume if present)
  const supabase = createServerClient()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) return NextResponse.redirect(new URL('/login', req.url))

  const slug = session.user.email!.split('@')[0].replace(/[^a-z0-9]/gi, '-')

  await supabase.from('resumes').upsert({
    user_id: session.user.id,
    slug,
    content: importedData,
    github_token: access_token,  // store for future syncs
  }, { onConflict: 'user_id' })

  return NextResponse.redirect(new URL('/editor?imported=true', req.url))
}
