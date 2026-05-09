// POST /api/stripe/webhook
import { stripe, upgradeToPro } from '@/lib/stripe'
import { createAdminClient } from '@/lib/supabase/server'

export async function POST(req: Request) {
  const body = await req.text()
  const sig = req.headers.get('stripe-signature')!

  let event
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch {
    return Response.json({ error: 'invalid_signature' }, { status: 400 })
  }

  const admin = createAdminClient()

  switch (event.type) {
    // One-time purchase completed
    case 'checkout.session.completed': {
      const session = event.data.object as any
      if (session.payment_status === 'paid') {
        await upgradeToPro(session.customer, admin)
      }
      break
    }
    // Annual subscription renewed
    case 'invoice.paid': {
      const invoice = event.data.object as any
      await upgradeToPro(invoice.customer, admin)
      break
    }
    // Subscription cancelled / payment failed — downgrade
    case 'customer.subscription.deleted':
    case 'invoice.payment_failed': {
      const obj = event.data.object as any
      await admin
        .from('profiles')
        .update({ plan: 'free' })
        .eq('stripe_customer_id', obj.customer)
      break
    }
  }

  return Response.json({ received: true })
}
