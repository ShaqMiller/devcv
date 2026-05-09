// POST /api/bullets
import Anthropic from '@anthropic-ai/sdk'
import { createServerClient } from '@/lib/supabase/server'
import { canUseFeature } from '@/lib/stripe'
import type { BulletWriterPayload } from '@/types'

const anthropic = new Anthropic()

function buildPrompt(jobDesc: string, roleNotes: string): string {
  return `You are an expert technical resume writer for software engineers.

The candidate is applying for this role:
<job_description>
${jobDesc}
</job_description>

Here are their rough notes about what they did in a previous role:
<role_notes>
${roleNotes}
</role_notes>

Rewrite their notes as 3–5 resume bullet points that:
- Start with a strong action verb (Built, Reduced, Led, Shipped, Designed, etc.)
- Include specific metrics where you can reasonably infer them, or insert [add metric] as a placeholder
- Mirror keywords from the job description naturally for ATS compatibility
- Are concise — one line each, maximum 20 words
- Sound like a senior engineer wrote them, not an HR team

Return ONLY the bullet points, one per line, each starting with •`
}

export async function POST(req: Request) {
  // 1. Auth check
  const supabase = createServerClient()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) return Response.json({ error: 'unauthorized' }, { status: 401 })

  // 2. Plan / credit check
  const { data: profile } = await supabase
    .from('profiles')
    .select('plan, ai_credits_used')
    .eq('id', session.user.id)
    .single()

  if (!profile || !canUseFeature(profile as any, 'ai_credits')) {
    return Response.json({ error: 'upgrade_required' }, { status: 402 })
  }

  // 3. Validate body
  const body: BulletWriterPayload = await req.json()
  if (!body.jobDesc?.trim() || !body.roleNotes?.trim()) {
    return Response.json({ error: 'missing_fields' }, { status: 400 })
  }

  // 4. Increment credit usage (before calling Claude — prevents double spend on retry)
  await supabase
    .from('profiles')
    .update({ ai_credits_used: profile.ai_credits_used + 1 })
    .eq('id', session.user.id)

  // 5. Stream Claude response directly to the browser
  const stream = await anthropic.messages.stream({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 1024,
    messages: [{ role: 'user', content: buildPrompt(body.jobDesc, body.roleNotes) }],
  })

  return new Response(stream.toReadableStream())
}
