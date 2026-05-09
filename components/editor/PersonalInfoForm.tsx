'use client'
import type { ResumeData } from '@/types'

interface Props {
  data: ResumeData
  onChange: <K extends keyof ResumeData>(key: K, value: ResumeData[K]) => void
}

const field = (
  label: string,
  key: keyof ResumeData,
  data: ResumeData,
  onChange: Props['onChange'],
  opts?: { placeholder?: string; multiline?: boolean }
) => (
  <div style={{ marginBottom: 20 }}>
    <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: '#374151', marginBottom: 6 }}>
      {label}
    </label>
    {opts?.multiline ? (
      <textarea
        value={(data[key] as string) ?? ''}
        onChange={(e) => onChange(key, e.target.value as any)}
        placeholder={opts.placeholder}
        rows={3}
        style={inputStyle}
      />
    ) : (
      <input
        type="text"
        value={(data[key] as string) ?? ''}
        onChange={(e) => onChange(key, e.target.value as any)}
        placeholder={opts?.placeholder}
        style={inputStyle}
      />
    )}
  </div>
)

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '10px 12px', border: '1px solid #e5e7eb',
  borderRadius: 8, fontSize: 14, outline: 'none', fontFamily: 'inherit',
  background: '#fff', resize: 'vertical',
}

export function PersonalInfoForm({ data, onChange }: Props) {
  return (
    <div style={{ maxWidth: 600 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div>{field('Full name', 'name', data, onChange, { placeholder: 'Jane Smith' })}</div>
        <div>{field('Job title', 'title', data, onChange, { placeholder: 'Senior Software Engineer' })}</div>
      </div>
      {field('Email', 'email', data, onChange, { placeholder: 'jane@example.com' })}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div>{field('Location', 'location', data, onChange, { placeholder: 'San Francisco, CA' })}</div>
        <div>{field('Website', 'website', data, onChange, { placeholder: 'https://janesmith.dev' })}</div>
      </div>
      {field('GitHub URL', 'github', data, onChange, { placeholder: 'https://github.com/janesmith' })}
      {field('Bio / summary', 'bio', data, onChange, {
        placeholder: 'A short paragraph about you — 2–3 sentences max.',
        multiline: true,
      })}
    </div>
  )
}
