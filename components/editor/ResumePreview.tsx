'use client'
import type { ResumeData } from '@/types'

async function redirectToCheckout() {
  const res = await fetch('/api/stripe/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_MONTHLY }),
  })
  const { url } = await res.json()
  window.location.href = url
}

interface Props {
  data: ResumeData
  isPro: boolean
}

export function ResumePreview({ data, isPro }: Props) {
  return (
    <div style={{ padding: 24 }}>
      <div style={{
        background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12,
        padding: '32px 28px', maxWidth: 560, margin: '0 auto',
        fontFamily: 'Georgia, serif', fontSize: 13, lineHeight: 1.6, color: '#111',
      }}>

        {/* Header */}
        <h1 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 2px', fontFamily: 'system-ui' }}>
          {data.name || 'Your Name'}
        </h1>
        <p style={{ fontSize: 14, color: '#4b5563', margin: '0 0 6px', fontFamily: 'system-ui' }}>
          {data.title || 'Software Engineer'}
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', fontSize: 12, color: '#6b7280', marginBottom: 16, fontFamily: 'system-ui' }}>
          {data.email && <span>{data.email}</span>}
          {data.location && <span>{data.location}</span>}
          {data.github && <a href={data.github} style={{ color: '#3b82f6', textDecoration: 'none' }}>GitHub</a>}
          {data.website && <a href={data.website} style={{ color: '#3b82f6', textDecoration: 'none' }}>Website</a>}
        </div>

        {data.bio && (
          <p style={{ fontSize: 13, color: '#374151', marginBottom: 16, lineHeight: 1.7 }}>{data.bio}</p>
        )}

        <hr style={{ border: 'none', borderTop: '1px solid #e5e7eb', margin: '16px 0' }} />

        {/* Skills */}
        {data.skills.length > 0 && (
          <section style={{ marginBottom: 18 }}>
            <h2 style={sectionHeading}>Skills</h2>
            <p style={{ fontSize: 13, color: '#374151' }}>{data.skills.join(' · ')}</p>
          </section>
        )}

        {/* Experience */}
        {data.experience.length > 0 && (
          <section style={{ marginBottom: 18 }}>
            <h2 style={sectionHeading}>Experience</h2>
            {data.experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <p style={{ fontWeight: 600, fontSize: 14, fontFamily: 'system-ui', margin: 0 }}>
                    {exp.role}{exp.company ? `, ${exp.company}` : ''}
                  </p>
                  <span style={{ fontSize: 12, color: '#6b7280', fontFamily: 'system-ui' }}>
                    {exp.startDate}{exp.startDate ? ' – ' : ''}{exp.endDate ?? (exp.startDate ? 'Present' : '')}
                  </span>
                </div>
                <ul style={{ margin: '6px 0 0 16px', padding: 0 }}>
                  {exp.bullets.filter(Boolean).map((b, i) => (
                    <li key={i} style={{ fontSize: 13, color: '#374151', marginBottom: 3 }}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        )}

        {/* Projects */}
        {data.projects.length > 0 && (
          <section style={{ marginBottom: 18 }}>
            <h2 style={sectionHeading}>Projects</h2>
            {data.projects.map((p) => (
              <div key={p.id} style={{ marginBottom: 10 }}>
                <span style={{ fontWeight: 600, fontSize: 13, fontFamily: 'system-ui' }}>
                  {p.url ? <a href={p.url} style={{ color: '#111', textDecoration: 'none' }}>{p.name}</a> : p.name}
                </span>
                {p.language && <span style={{ fontSize: 12, color: '#6b7280', marginLeft: 8 }}>{p.language}</span>}
                {p.description && <p style={{ fontSize: 13, color: '#374151', margin: '2px 0 0' }}>{p.description}</p>}
              </div>
            ))}
          </section>
        )}

        {/* PDF export */}
        <div style={{ marginTop: 20, textAlign: 'center' }}>
          {isPro ? (
            <a
              href="/api/pdf"
              download
              style={{
                display: 'inline-block', padding: '8px 18px',
                background: '#111', color: '#fff', borderRadius: 8,
                fontSize: 13, fontWeight: 600, textDecoration: 'none',
              }}
            >
              Download PDF
            </a>
          ) : (
            <div style={{
              padding: '12px', background: '#f9fafb', borderRadius: 8,
              fontSize: 13, color: '#6b7280',
            }}>
              PDF export available on Pro plan —{' '}
              <button
                onClick={redirectToCheckout}
                style={{ color: '#3b82f6', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 13, padding: 0 }}
              >
                Upgrade from $9/mo
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const sectionHeading: React.CSSProperties = {
  fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
  color: '#6b7280', margin: '0 0 8px', fontFamily: 'system-ui', borderBottom: '1px solid #f3f4f6',
  paddingBottom: 4,
}
