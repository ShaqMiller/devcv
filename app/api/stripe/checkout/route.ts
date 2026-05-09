// POST /api/stripe/checkout
import { createServerClient } from '@/lib/supabase/server'
import { stripe, getOrCreateCustomer } from '@/lib/stripe'
import { createAdminClient } from '@/lib/supabase/server'

export async function POST(req: Request) {
  const supabase = createServerClient()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) return Response.json({ error: 'unauthorized' }, { status: 401 })

  const { priceId } = await req.json()
  const validPrices = [
    process.env.NEXT_PUBLIC_STRIPE_PRICE_MONTHLY,
    process.env.NEXT_PUBLIC_STRIPE_PRICE_ANNUAL,
  ]
  if (!validPrices.includes(priceId)) {
    return Response.json({ error: 'invalid_price' }, { status: 400 })
  }

  const admin = createAdminClient()
  const customerId = await getOrCreateCustomer(session.user.id, session.user.email!, admin)

  const checkoutSession = await stripe.checkout.sessions.create({
    customer: customerId,
    mode: 'subscription',
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/editor?upgraded=true`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/editor`,
    metadata: { supabase_user_id: session.user.id },
  })

  return Response.json({ url: checkoutSession.url })
}
