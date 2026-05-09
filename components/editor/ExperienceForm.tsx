'use client'
import { useState } from 'react'
import { v4 as uuid } from 'uuid'
import type { ResumeData, ResumeExperience } from '@/types'

interface Props {
  data: ResumeData
  onChange: <K extends keyof ResumeData>(key: K, value: ResumeData[K]) => void
  isPro: boolean
  aiCreditsLeft: number
}

export function ExperienceForm({ data, onChange, isPro, aiCreditsLeft }: Props) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const addExperience = () => {
    const newExp: ResumeExperience = {
      id: uuid(),
      company: '',
      role: '',
      startDate: '',
      endDate: null,
      bullets: [],
    }
    onChange('experience', [...data.experience, newExp])
    setExpandedId(newExp.id)
  }

  const updateExp = (id: string, updates: Partial<ResumeExperience>) => {
    onChange(
      'experience',
      data.experience.map((e) => (e.id === id ? { ...e, ...updates } : e))
    )
  }

  const removeExp = (id: string) => {
    onChange('experience', data.experience.filter((e) => e.id !== id))
  }

  return (
    <div style={{ maxWidth: 680 }}>
      {data.experience.length === 0 && (
        <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 20 }}>
          No experience added yet. Add your most recent role first.
        </p>
      )}

      {data.experience.map((exp) => (
        <ExperienceCard
          key={exp.id}
          exp={exp}
          expanded={expandedId === exp.id}
          onToggle={() => setExpandedId(expandedId === exp.id ? null : exp.id)}
          onChange={(updates) => updateExp(exp.id, updates)}
          onRemove={() => removeExp(exp.id)}
          isPro={isPro}
          aiCreditsLeft={aiCreditsLeft}
        />
      ))}

      <button onClick={addExperience} style={addBtnStyle}>
        + Add role
      </button>
    </div>
  )
}

// ── Experience card with inline AI bullet writer ──────────────────────────────

interface CardProps {
  exp: ResumeExperience
  expanded: boolean
  onToggle: () => void
  onChange: (updates: Partial<ResumeExperience>) => void
  onRemove: () => void
  isPro: boolean
  aiCreditsLeft: number
}

function ExperienceCard({ exp, expanded, onToggle, onChange, onRemove, isPro, aiCreditsLeft }: CardProps) {
  const [jobDesc, setJobDesc] = useState('')
  const [roleNotes, setRoleNotes] = useState('')
  const [generatedBullets, setGeneratedBullets] = useState('')
  const [generating, setGenerating] = useState(false)
  const [showAI, setShowAI] = useState(false)

  const canUseAI = isPro || aiCreditsLeft > 0

  const generateBullets = async () => {
    if (!canUseAI) return
    setGenerating(true)
    setGeneratedBullets('')

    const res = await fetch('/api/bullets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jobDesc, roleNotes, experienceId: exp.id }),
    })

    if (res.status === 402) {
      setGeneratedBullets('Upgrade to Pro to generate more bullets.')
      setGenerating(false)
      return
    }

    const reader = res.body!.getReader()
    const decoder = new TextDecoder()
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      setGeneratedBullets((prev) => prev + decoder.decode(value))
    }
    setGenerating(false)
  }

  const acceptBullets = () => {
    const bullets = generatedBullets
      .split('\n')
      .map((b) => b.replace(/^•\s*/, '').trim())
      .filter(Boolean)
    onChange({ bullets })
    setShowAI(false)
    setGeneratedBullets('')
  }

  return (
    <div style={{ border: '1px solid #e5e7eb', borderRadius: 12, marginBottom: 12, overflow: 'hidden' }}>
      {/* Header row */}
      <div
        style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '14px 16px', cursor: 'pointer', background: '#fafafa',
        }}
        onClick={onToggle}
      >
        <div>
          <p style={{ fontWeight: 500, fontSize: 15, margin: 0 }}>
            {exp.role || 'New role'}{exp.company ? ` · ${exp.company}` : ''}
          </p>
          {exp.startDate && (
            <p style={{ fontSize: 13, color: '#6b7280', margin: '2px 0 0' }}>
              {exp.startDate} – {exp.endDate ?? 'Present'}
            </p>
          )}
        </div>
        <span style={{ color: '#9ca3af', fontSize: 12 }}>{expanded ? '▲' : '▼'}</span>
      </div>

      {expanded && (
        <div style={{ padding: 16, borderTop: '1px solid #f3f4f6' }}>
          {/* Fields */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
            <input placeholder="Company" value={exp.company}
              onChange={(e) => onChange({ company: e.target.value })} style={inputStyle} />
            <input placeholder="Role / title" value={exp.role}
              onChange={(e) => onChange({ role: e.target.value })} style={inputStyle} />
            <input placeholder="Start date  e.g. Jan 2022" value={exp.startDate}
              onChange={(e) => onChange({ startDate: e.target.value })} style={inputStyle} />
            <input placeholder="End date (leave blank for current)" value={exp.endDate ?? ''}
              onChange={(e) => onChange({ endDate: e.target.value || null })} style={inputStyle} />
          </div>

          {/* Manual bullets */}
          <label style={labelStyle}>Bullet points</label>
          <textarea
            value={exp.bullets.join('\n')}
            onChange={(e) => onChange({ bullets: e.target.value.split('\n') })}
            placeholder="One bullet per line — or use AI to generate them below"
            rows={4}
            style={{ ...inputStyle, resize: 'vertical' }}
          />

          {/* AI bullet writer toggle */}
          <button
            onClick={() => setShowAI(!showAI)}
            style={{
              marginTop: 10, fontSize: 13, padding: '7px 14px',
              background: '#f5f3ff', border: '1px solid #c4b5fd',
              borderRadius: 8, cursor: 'pointer', color: '#5b21b6',
            }}
          >
            {showAI ? 'Hide AI writer' : `✦ Write bullets with AI${!isPro ? ` (${aiCreditsLeft} left)` : ''}`}
          </button>

          {showAI && (
            <div style={{ marginTop: 14, background: '#faf5ff', borderRadius: 10, padding: 14 }}>
              <label style={labelStyle}>Paste the job description</label>
              <textarea value={jobDesc} onChange={(e) => setJobDesc(e.target.value)}
                rows={4} placeholder="Paste the full job description here…" style={{ ...inputStyle, marginBottom: 10 }} />

              <label style={labelStyle}>Your rough notes about this role</label>
              <textarea value={roleNotes} onChange={(e) => setRoleNotes(e.target.value)}
                rows={3} placeholder="e.g. built checkout flow, reduced load time by 40%, led team of 3…" style={{ ...inputStyle, marginBottom: 10 }} />

              {!canUseAI ? (
                <UpgradePrompt />
              ) : (
                <button onClick={generateBullets} disabled={generating || !jobDesc || !roleNotes}
                  style={{
                    padding: '9px 18px', background: '#7c3aed', color: '#fff',
                    border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 14,
                    opacity: generating || !jobDesc || !roleNotes ? 0.6 : 1,
                  }}>
                  {generating ? 'Writing…' : 'Generate bullets'}
                </button>
              )}

              {generatedBullets && (
                <div style={{ marginTop: 14 }}>
                  <pre style={{
                    background: '#fff', border: '1px solid #e5e7eb', borderRadius: 8,
                    padding: 12, fontSize: 14, lineHeight: 1.7, whiteSpace: 'pre-wrap', fontFamily: 'inherit',
                  }}>
                    {generatedBullets}
                  </pre>
                  {!generating && (
                    <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                      <button onClick={acceptBullets} style={{
                        padding: '8px 16px', background: '#059669', color: '#fff',
                        border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 13,
                      }}>
                        Accept bullets
                      </button>
                      <button onClick={generateBullets} style={{
                        padding: '8px 16px', background: '#fff', border: '1px solid #e5e7eb',
                        borderRadius: 8, cursor: 'pointer', fontSize: 13,
                      }}>
                        Regenerate
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          <button onClick={onRemove} style={{
            marginTop: 14, fontSize: 13, color: '#ef4444', background: 'none',
            border: 'none', cursor: 'pointer', padding: 0,
          }}>
            Remove role
          </button>
        </div>
      )}
    </div>
  )
}

function UpgradePrompt() {
  const upgrade = async (priceId: string) => {
    const res = await fetch('/api/stripe/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ priceId }),
    })
    const { url } = await res.json()
    window.location.href = url
  }

  return (
    <div style={{ background: '#fef3c7', borderRadius: 8, padding: 12, fontSize: 13, color: '#92400e' }}>
      You've used all 3 free AI credits.{' '}
      <button onClick={() => upgrade(process.env.NEXT_PUBLIC_STRIPE_PRICE_MONTHLY!)}
        style={{ color: '#d97706', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer', fontSize: 13 }}>
        Upgrade from $9/mo
      </button>{' '}
      for unlimited access.
    </div>
  )
}

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '10px 12px', border: '1px solid #e5e7eb',
  borderRadius: 8, fontSize: 14, outline: 'none', fontFamily: 'inherit', background: '#fff',
}
const labelStyle: React.CSSProperties = {
  display: 'block', fontSize: 13, fontWeight: 500, color: '#374151', marginBottom: 6,
}
const addBtnStyle: React.CSSProperties = {
  width: '100%', padding: '12px', border: '2px dashed #e5e7eb',
  borderRadius: 12, background: 'none', cursor: 'pointer', fontSize: 14,
  color: '#6b7280', marginTop: 4,
}
