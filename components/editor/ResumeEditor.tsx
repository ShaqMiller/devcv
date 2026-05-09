'use client'
import { useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { PersonalInfoForm } from './PersonalInfoForm'
import { ExperienceForm } from './ExperienceForm'
import { ProjectsForm } from './ProjectsForm'
import { SkillsForm } from './SkillsForm'
import { ResumePreview } from './ResumePreview'
import type { Resume, Profile, ResumeData } from '@/types'

const EMPTY_RESUME: ResumeData = {
  name: '',
  title: '',
  email: '',
  location: null,
  github: null,
  website: null,
  bio: null,
  skills: [],
  projects: [],
  experience: [],
}

type Section = 'personal' | 'experience' | 'projects' | 'skills'

interface Props {
  initialResume: Resume | null
  profile: Profile | null
  justImported: boolean
  justUpgraded: boolean
}

export function ResumeEditor({ initialResume, profile, justImported, justUpgraded }: Props) {
  const supabase = createClient()
  const [resumeData, setResumeData] = useState<ResumeData>(
    initialResume?.content ?? EMPTY_RESUME
  )
  const [activeSection, setActiveSection] = useState<Section>('personal')
  const [saving, setSaving] = useState(false)
  const [saveMsg, setSaveMsg] = useState('')
  const [showPreview, setShowPreview] = useState(false)
  const [isPublic, setIsPublic] = useState(initialResume?.is_public ?? false)
  const [publishing, setPublishing] = useState(false)
  const [copied, setCopied] = useState(false)

  const resumeSlug = initialResume?.slug ?? null
  const isPro = profile?.plan === 'pro'

  const togglePublish = async () => {
    if (!resumeSlug) return
    setPublishing(true)
    const next = !isPublic
    const { error } = await supabase
      .from('resumes')
      .update({ is_public: next })
      .eq('slug', resumeSlug)
    if (!error) setIsPublic(next)
    setPublishing(false)
  }

  const copyPublicLink = () => {
    const url = `${process.env.NEXT_PUBLIC_APP_URL}/cv/${resumeSlug}`
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const updateField = useCallback(<K extends keyof ResumeData>(
    key: K,
    value: ResumeData[K]
  ) => {
    setResumeData((prev) => ({ ...prev, [key]: value }))
  }, [])

  const save = async () => {
    setSaving(true)
    const { error } = await supabase
      .from('resumes')
      .upsert({ content: resumeData }, { onConflict: 'user_id' })

    setSaveMsg(error ? 'Error saving' : 'Saved')
    setSaving(false)
    setTimeout(() => setSaveMsg(''), 2000)
  }

  const sections: { id: Section; label: string }[] = [
    { id: 'personal', label: 'Personal info' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
  ]

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'system-ui, sans-serif' }}>

      {/* ── Sidebar nav ── */}
      <aside style={{
        width: 200, borderRight: '1px solid #e5e7eb',
        padding: '24px 0', display: 'flex', flexDirection: 'column', gap: 4,
        background: '#fafafa',
      }}>
        <div style={{ padding: '0 16px 20px', fontWeight: 600, fontSize: 16 }}>
          DevCV
        </div>

        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => setActiveSection(s.id)}
            style={{
              background: activeSection === s.id ? '#eff6ff' : 'none',
              border: 'none',
              textAlign: 'left',
              padding: '10px 16px',
              cursor: 'pointer',
              fontSize: 14,
              color: activeSection === s.id ? '#1d4ed8' : '#374151',
              fontWeight: activeSection === s.id ? 500 : 400,
              borderLeft: activeSection === s.id ? '3px solid #3b82f6' : '3px solid transparent',
            }}
          >
            {s.label}
          </button>
        ))}

        <div style={{ marginTop: 'auto', padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {/* GitHub import */}
          <a
            href="/api/github/auth"
            style={{
              display: 'block', textAlign: 'center', padding: '8px 12px',
              background: '#18181b', color: '#fff', borderRadius: 8,
              textDecoration: 'none', fontSize: 13,
            }}
          >
            Import GitHub
          </a>

          {/* Publish toggle */}
          {isPro ? (
            <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: 8 }}>
              <button
                onClick={togglePublish}
                disabled={publishing || !resumeSlug}
                style={{
                  display: 'block', width: '100%', textAlign: 'center',
                  padding: '8px 12px', borderRadius: 8, fontSize: 13,
                  border: '1px solid #e5e7eb', cursor: 'pointer',
                  background: isPublic ? '#f0fdf4' : '#fff',
                  color: isPublic ? '#059669' : '#374151',
                  fontWeight: 500,
                }}
              >
                {publishing ? 'Updating…' : isPublic ? '● Public' : '○ Make public'}
              </button>
              {isPublic && resumeSlug && (
                <button
                  onClick={copyPublicLink}
                  style={{
                    display: 'block', width: '100%', textAlign: 'center',
                    padding: '6px 12px', borderRadius: 8, fontSize: 12,
                    border: 'none', cursor: 'pointer', background: 'none',
                    color: copied ? '#059669' : '#3b82f6',
                  }}
                >
                  {copied ? 'Copied!' : 'Copy link'}
                </button>
              )}
            </div>
          ) : (
            <div style={{ fontSize: 12, color: '#9ca3af', textAlign: 'center', paddingTop: 4 }}>
              Public link available on Pro
            </div>
          )}

          {/* Plan badge */}
          <div style={{
            textAlign: 'center', fontSize: 12, padding: '4px 0',
            color: isPro ? '#059669' : '#6b7280',
          }}>
            {isPro ? '✦ Pro plan' : `Free · ${profile?.ai_credits_used ?? 0}/3 AI uses`}
          </div>
        </div>
      </aside>

      {/* ── Main editor area ── */}
      <main style={{ flex: 1, overflowY: 'auto', padding: 32 }}>

        {/* Top bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <h1 style={{ fontSize: 20, fontWeight: 600 }}>
            {sections.find((s) => s.id === activeSection)?.label}
          </h1>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            {saveMsg && <span style={{ fontSize: 13, color: '#6b7280' }}>{saveMsg}</span>}
            <button
              onClick={() => setShowPreview(!showPreview)}
              style={{
                padding: '8px 16px', border: '1px solid #e5e7eb',
                borderRadius: 8, background: '#fff', cursor: 'pointer', fontSize: 14,
              }}
            >
              {showPreview ? 'Hide preview' : 'Preview'}
            </button>
            <button
              onClick={save}
              disabled={saving}
              style={{
                padding: '8px 16px', border: 'none',
                borderRadius: 8, background: '#3b82f6', color: '#fff',
                cursor: 'pointer', fontSize: 14, fontWeight: 500,
                opacity: saving ? 0.7 : 1,
              }}
            >
              {saving ? 'Saving…' : 'Save'}
            </button>
          </div>
        </div>

        {/* Toast banners */}
        {justImported && (
          <div style={{
            background: '#f0fdf4', border: '1px solid #86efac',
            borderRadius: 8, padding: '12px 16px', marginBottom: 24, fontSize: 14, color: '#166534',
          }}>
            GitHub data imported. Review and fill in your work experience below.
          </div>
        )}
        {justUpgraded && (
          <div style={{
            background: '#eff6ff', border: '1px solid #93c5fd',
            borderRadius: 8, padding: '12px 16px', marginBottom: 24, fontSize: 14, color: '#1e40af',
          }}>
            You're on Pro. Unlimited AI bullet writing and PDF export unlocked.
          </div>
        )}

        {/* Active section form */}
        {activeSection === 'personal' && (
          <PersonalInfoForm data={resumeData} onChange={updateField} />
        )}
        {activeSection === 'experience' && (
          <ExperienceForm
            data={resumeData}
            onChange={updateField}
            isPro={isPro}
            aiCreditsLeft={Math.max(0, 3 - (profile?.ai_credits_used ?? 0))}
          />
        )}
        {activeSection === 'projects' && (
          <ProjectsForm data={resumeData} onChange={updateField} />
        )}
        {activeSection === 'skills' && (
          <SkillsForm data={resumeData} onChange={updateField} />
        )}
      </main>

      {/* ── Live preview panel ── */}
      {showPreview && (
        <aside style={{
          width: 480, borderLeft: '1px solid #e5e7eb',
          overflowY: 'auto', background: '#f9fafb',
        }}>
          <ResumePreview data={resumeData} isPro={isPro} />
        </aside>
      )}
    </div>
  )
}
