import Stripe from 'stripe'
import { PLAN_LIMITS, type Profile } from '@/types'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-04-10',
})

// ─── Create or retrieve Stripe customer ──────────────────────────────────────

export async function getOrCreateCustomer(
  userId: string,
  email: string,
  supabaseAdmin: ReturnType<typeof import('./supabase/server').createAdminClient>
): Promise<string> {
  const { data: profile } = await supabaseAdmin
    .from('profiles')
    .select('stripe_customer_id')
    .eq('id', userId)
    .single()

  if (profile?.stripe_customer_id) return profile.stripe_customer_id

  const customer = await stripe.customers.create({
    email,
    metadata: { supabase_user_id: userId },
  })

  await supabaseAdmin
    .from('profiles')
    .update({ stripe_customer_id: customer.id })
    .eq('id', userId)

  return customer.id
}

// ─── Check if user can use a feature ─────────────────────────────────────────

export function canUseFeature(
  profile: Profile,
  feature: keyof typeof PLAN_LIMITS.free
): boolean {
  const limits = PLAN_LIMITS[profile.plan]

  if (feature === 'ai_credits') {
    return profile.ai_credits_used < (limits.ai_credits as number)
  }

  return limits[feature] as boolean
}

// ─── Upgrade user plan after successful payment ───────────────────────────────

export async function upgradeToPro(
  stripeCustomerId: string,
  supabaseAdmin: ReturnType<typeof import('./supabase/server').createAdminClient>
) {
  await supabaseAdmin
    .from('profiles')
    .update({ plan: 'pro' })
    .eq('stripe_customer_id', stripeCustomerId)
}
