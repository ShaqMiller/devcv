'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const supabase = createClient()
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/callback`,
      },
    })

    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      setSent(true)
      setLoading(false)
    }
  }

  if (sent) {
    return (
      <div style={card}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 32, marginBottom: 12 }}>✉️</div>
          <h1 style={heading}>Check your email</h1>
          <p style={sub}>We sent a magic link to <strong>{email}</strong>. Click it to sign in — no password needed.</p>
          <button
            onClick={() => { setSent(false); setEmail('') }}
            style={ghost}
          >
            Use a different email
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={card}>
      <h1 style={heading}>Sign in to DevCV</h1>
      <p style={sub}>Enter your email and we'll send you a magic link.</p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={loading}
          style={input}
        />
        {error && <p style={{ color: '#ef4444', fontSize: 13, margin: 0 }}>{error}</p>}
        <button type="submit" disabled={loading || !email} style={primary}>
          {loading ? 'Sending…' : 'Send magic link'}
        </button>
      </form>

      <p style={{ fontSize: 13, color: '#6b7280', textAlign: 'center', marginTop: 20 }}>
        No account? Just enter your email above — we'll create one automatically.
      </p>
    </div>
  )
}

const card: React.CSSProperties = {
  background: '#fff',
  border: '1px solid #e5e7eb',
  borderRadius: 12,
  padding: '32px 28px',
  boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
}

const heading: React.CSSProperties = {
  fontSize: 20,
  fontWeight: 700,
  margin: '0 0 6px',
  color: '#111',
}

const sub: React.CSSProperties = {
  fontSize: 14,
  color: '#6b7280',
  margin: '0 0 20px',
}

const input: React.CSSProperties = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: 8,
  border: '1px solid #d1d5db',
  fontSize: 14,
  outline: 'none',
  boxSizing: 'border-box',
}

const primary: React.CSSProperties = {
  padding: '10px 16px',
  borderRadius: 8,
  border: 'none',
  background: '#3b82f6',
  color: '#fff',
  fontSize: 14,
  fontWeight: 600,
  cursor: 'pointer',
  opacity: 1,
}

const ghost: React.CSSProperties = {
  marginTop: 16,
  background: 'none',
  border: 'none',
  color: '#3b82f6',
  fontSize: 13,
  cursor: 'pointer',
  textDecoration: 'underline',
}
