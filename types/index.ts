// ─── Resume Data ────────────────────────────────────────────────────────────

export interface ResumeProject {
  id: string
  name: string
  description: string | null
  url: string | null
  language: string | null
  stars: number
}

export interface ResumeExperience {
  id: string
  company: string
  role: string
  startDate: string
  endDate: string | null   // null = present
  bullets: string[]
}

export interface ResumeData {
  name: string
  title: string
  email: string
  location: string | null
  github: string | null
  website: string | null
  bio: string | null
  skills: string[]
  projects: ResumeProject[]
  experience: ResumeExperience[]
}

// ─── Database Rows ───────────────────────────────────────────────────────────

export interface Resume {
  id: string
  user_id: string
  slug: string
  content: ResumeData
  github_token: string | null
  is_public: boolean
  updated_at: string
}

export interface Profile {
  id: string
  plan: 'free' | 'pro'
  stripe_customer_id: string | null
  ai_credits_used: number
}

// ─── API Payloads ────────────────────────────────────────────────────────────

export interface BulletWriterPayload {
  jobDesc: string
  roleNotes: string
  experienceId: string
}

export interface GitHubUser {
  name: string | null
  bio: string | null
  location: string | null
  html_url: string
  blog: string | null
  avatar_url: string
}

export interface GitHubRepo {
  id: number
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  fork: boolean
  pushed_at: string
}

// ─── Plan limits ─────────────────────────────────────────────────────────────

export const PLAN_LIMITS = {
  free: {
    ai_credits: 3,
    resumes: 1,
    pdf_export: false,
    public_link: false,
  },
  pro: {
    ai_credits: Infinity,
    resumes: Infinity,
    pdf_export: true,
    public_link: true,
  },
} as const
