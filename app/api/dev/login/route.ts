import { NextResponse } from 'next/server'
import { createAdminClient, createServerClient } from '@/lib/supabase/server'

const DEV_PASSWORD = 'devcv-dev-local-only'

export async function GET() {
  if (process.env.NODE_ENV !== 'development') {
    return new Response('Not found', { status: 404 })
  }

  const email = process.env.DEV_USER_EMAIL
  if (!email) {
    return new Response('Set DEV_USER_EMAIL in .env.local', { status: 500 })
  }

  const admin = createAdminClient()

  // Ensure user exists and has the known dev password
  const { data: { users } } = await admin.auth.admin.listUsers()
  const existing = users.find((u) => u.email === email)

  if (existing) {
    await admin.auth.admin.updateUserById(existing.id, {
      password: DEV_PASSWORD,
      email_confirm: true,
    })
  } else {
    await admin.auth.admin.createUser({
      email,
      password: DEV_PASSWORD,
      email_confirm: true,
    })
  }

  // Sign in with password — sets real session cookies
  const supabase = createServerClient()
  const { error } = await supabase.auth.signInWithPassword({ email, password: DEV_PASSWORD })

  if (error) {
    return new Response(`Sign in failed: ${error.message}`, { status: 500 })
  }

  return NextResponse.redirect('http://localhost:3000/editor')
}
