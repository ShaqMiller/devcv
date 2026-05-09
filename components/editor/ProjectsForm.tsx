'use client'
import { v4 as uuid } from 'uuid'
import type { ResumeData, ResumeProject } from '@/types'

// ─── Projects Form ────────────────────────────────────────────────────────────

interface ProjectsProps {
  data: ResumeData
  onChange: <K extends keyof ResumeData>(key: K, value: ResumeData[K]) => void
}

export function ProjectsForm({ data, onChange }: ProjectsProps) {
  const addProject = () => {
    onChange('projects', [
      ...data.projects,
      { id: uuid(), name: '', description: null, url: null, language: null, stars: 0 },
    ])
  }

  const updateProject = (id: string, updates: Partial<ResumeProject>) => {
    onChange('projects', data.projects.map((p) => (p.id === id ? { ...p, ...updates } : p)))
  }

  const removeProject = (id: string) => {
    onChange('projects', data.projects.filter((p) => p.id !== id))
  }

  return (
    <div style={{ maxWidth: 680 }}>
      {data.projects.length === 0 && (
        <p style={{ color: '#6b7280', fontSize: 14, marginBottom: 20 }}>
          No projects yet. GitHub import auto-fills your top repos here.
        </p>
      )}

      {data.projects.map((project) => (
        <div key={project.id} style={cardStyle}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
            <input placeholder="Project name" value={project.name}
              onChange={(e) => updateProject(project.id, { name: e.target.value })} style={inputStyle} />
            <input placeholder="Language / tech" value={project.language ?? ''}
              onChange={(e) => updateProject(project.id, { language: e.target.value || null })} style={inputStyle} />
          </div>
          <input placeholder="URL (GitHub, live site…)" value={project.url ?? ''}
            onChange={(e) => updateProject(project.id, { url: e.target.value || null })}
            style={{ ...inputStyle, marginBottom: 12 }} />
          <textarea placeholder="Short description — what it does and why it matters"
            value={project.description ?? ''}
            onChange={(e) => updateProject(project.id, { description: e.target.value || null })}
            rows={2} style={{ ...inputStyle, resize: 'vertical', marginBottom: 8 }} />
          <button onClick={() => removeProject(project.id)} style={removeBtnStyle}>
            Remove
          </button>
        </div>
      ))}

      <button onClick={addProject} style={addBtnStyle}>+ Add project</button>
    </div>
  )
}

// ─── Skills Form ──────────────────────────────────────────────────────────────

interface SkillsProps {
  data: ResumeData
  onChange: <K extends keyof ResumeData>(key: K, value: ResumeData[K]) => void
}

export function SkillsForm({ data, onChange }: SkillsProps) {
  const addSkill = (skill: string) => {
    const trimmed = skill.trim()
    if (!trimmed || data.skills.includes(trimmed)) return
    onChange('skills', [...data.skills, trimmed])
  }

  const removeSkill = (skill: string) => {
    onChange('skills', data.skills.filter((s) => s !== skill))
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      addSkill(e.currentTarget.value)
      e.currentTarget.value = ''
    }
  }

  return (
    <div style={{ maxWidth: 600 }}>
      <p style={{ fontSize: 14, color: '#6b7280', marginBottom: 16 }}>
        Type a skill and press Enter or comma to add. GitHub import auto-fills languages.
      </p>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
        {data.skills.map((skill) => (
          <span key={skill} style={{
            background: '#eff6ff', color: '#1d4ed8', padding: '5px 12px',
            borderRadius: 20, fontSize: 13, display: 'flex', alignItems: 'center', gap: 6,
          }}>
            {skill}
            <button onClick={() => removeSkill(skill)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: '#93c5fd', fontSize: 14, lineHeight: 1, padding: 0,
            }}>×</button>
          </span>
        ))}
      </div>

      <input
        placeholder="React, TypeScript, Postgres… (press Enter)"
        onKeyDown={handleKeyDown}
        style={inputStyle}
      />
    </div>
  )
}

// ─── Shared styles ────────────────────────────────────────────────────────────

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '10px 12px', border: '1px solid #e5e7eb',
  borderRadius: 8, fontSize: 14, outline: 'none', fontFamily: 'inherit', background: '#fff',
}
const cardStyle: React.CSSProperties = {
  border: '1px solid #e5e7eb', borderRadius: 12, padding: 16, marginBottom: 12,
}
const addBtnStyle: React.CSSProperties = {
  width: '100%', padding: 12, border: '2px dashed #e5e7eb',
  borderRadius: 12, background: 'none', cursor: 'pointer',
  fontSize: 14, color: '#6b7280', marginTop: 4,
}
const removeBtnStyle: React.CSSProperties = {
  fontSize: 13, color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', padding: 0,
}
