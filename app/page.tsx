import { CheckoutButton } from '@/components/landing/CheckoutButton'

export default function LandingPage() {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', color: '#111', lineHeight: 1.6 }}>

      {/* Nav */}
      <nav style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 24px', borderBottom: '1px solid #f3f4f6', background: '#fff',
        position: 'sticky', top: 0, zIndex: 10,
      }}>
        <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em' }}>
          Dev<span style={{ color: '#3b82f6' }}>CV</span>
        </span>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <a href="/login" style={{ fontSize: 14, color: '#6b7280', textDecoration: 'none' }}>Sign in</a>
          <a href="/signup" style={ctaBtn}>Get started free</a>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ textAlign: 'center', padding: '80px 24px 64px', background: '#fff' }}>
        <div style={{
          display: 'inline-block', background: '#eff6ff', color: '#3b82f6',
          fontSize: 12, fontWeight: 600, padding: '4px 12px', borderRadius: 999,
          letterSpacing: '0.04em', marginBottom: 20,
        }}>
          AI-powered resume builder for developers
        </div>
        <h1 style={{
          fontSize: 'clamp(32px, 6vw, 56px)', fontWeight: 800, lineHeight: 1.15,
          letterSpacing: '-0.03em', margin: '0 auto 20px', maxWidth: 700,
        }}>
          Your GitHub profile is already<br />
          <span style={{ color: '#3b82f6' }}>a resume. Let&apos;s make it one.</span>
        </h1>
        <p style={{ fontSize: 18, color: '#4b5563', maxWidth: 520, margin: '0 auto 36px', lineHeight: 1.7 }}>
          Import your repos, write standout bullets with AI, and export a clean PDF — in minutes.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="/signup" style={ctaBtn}>Get started free →</a>
          <a href="#pricing" style={ghostBtn}>See pricing</a>
        </div>
      </section>

      {/* How it works */}
      <section style={{ background: '#f9fafb', padding: '64px 24px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <h2 style={sectionTitle}>How it works</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24 }}>
            {[
              { step: '01', title: 'Connect GitHub', body: 'OAuth import pulls your repos, top languages, and star counts automatically.' },
              { step: '02', title: 'Write bullets with AI', body: 'Paste a job description. Claude writes ATS-ready bullet points tailored to the role.' },
              { step: '03', title: 'Export & share', body: 'Download a pixel-perfect PDF or share a public link — your resume lives at devCV.io/cv/you.' },
            ].map(({ step, title, body }) => (
              <div key={step} style={{
                background: '#fff', borderRadius: 12, padding: '28px 24px',
                border: '1px solid #e5e7eb',
              }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#3b82f6', letterSpacing: '0.06em', marginBottom: 10 }}>
                  STEP {step}
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 700, margin: '0 0 8px' }}>{title}</h3>
                <p style={{ fontSize: 14, color: '#6b7280', margin: 0 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '64px 24px', background: '#fff' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <h2 style={sectionTitle}>Everything developers need</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 20 }}>
            {[
              { icon: '⚡', title: 'GitHub import', body: 'Repos, languages, and star counts pulled in one click.' },
              { icon: '✦', title: 'AI bullet writer', body: 'Claude writes 3-5 tailored bullets per role — you edit and accept.' },
              { icon: '📄', title: 'PDF export', body: 'Clean, ATS-friendly PDF ready to attach to any application.' },
              { icon: '🔗', title: 'Public link', body: 'Share devCV.io/cv/yourname — a live resume that updates as you edit.' },
            ].map(({ icon, title, body }) => (
              <div key={title} style={{
                border: '1px solid #e5e7eb', borderRadius: 12, padding: '24px 20px',
              }}>
                <div style={{ fontSize: 24, marginBottom: 10 }}>{icon}</div>
                <h3 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 6px' }}>{title}</h3>
                <p style={{ fontSize: 13, color: '#6b7280', margin: 0 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" style={{ padding: '64px 24px', background: '#f9fafb' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <h2 style={sectionTitle}>Simple pricing</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>

            {/* Free */}
            <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: '28px 24px' }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: '#6b7280', margin: '0 0 6px', letterSpacing: '0.04em' }}>FREE</p>
              <p style={{ fontSize: 36, fontWeight: 800, margin: '0 0 4px', letterSpacing: '-0.02em' }}>$0</p>
              <p style={{ fontSize: 14, color: '#6b7280', margin: '0 0 24px' }}>No credit card required.</p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {['1 resume', '3 AI bullet generations', 'GitHub import', 'Live preview'].map((f) => (
                  <li key={f} style={{ fontSize: 14, display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span style={{ color: '#22c55e', fontWeight: 700 }}>✓</span> {f}
                  </li>
                ))}
                {['PDF export', 'Public link'].map((f) => (
                  <li key={f} style={{ fontSize: 14, display: 'flex', gap: 8, alignItems: 'center', color: '#9ca3af' }}>
                    <span>✗</span> {f}
                  </li>
                ))}
              </ul>
              <a href="/signup" style={{ ...ctaBtn, display: 'block', textAlign: 'center', background: '#f3f4f6', color: '#111' }}>
                Start for free
              </a>
            </div>

            {/* Monthly */}
            <div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: '28px 24px' }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: '#6b7280', margin: '0 0 6px', letterSpacing: '0.04em' }}>PRO MONTHLY</p>
              <p style={{ fontSize: 36, fontWeight: 800, margin: '0 0 4px', letterSpacing: '-0.02em' }}>
                $9 <span style={{ fontSize: 14, fontWeight: 400, color: '#6b7280' }}>/mo</span>
              </p>
              <p style={{ fontSize: 14, color: '#6b7280', margin: '0 0 24px' }}>Cancel any time.</p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {['Unlimited resumes', 'Unlimited AI bullets', 'GitHub import', 'Live preview', 'PDF export', 'Public shareable link'].map((f) => (
                  <li key={f} style={{ fontSize: 14, display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span style={{ color: '#22c55e', fontWeight: 700 }}>✓</span> {f}
                  </li>
                ))}
              </ul>
              <CheckoutButton
                priceId={process.env.NEXT_PUBLIC_STRIPE_PRICE_MONTHLY!}
                label="Get Pro Monthly"
                style={{ ...ctaBtn, display: 'block', width: '100%', textAlign: 'center', border: 'none', cursor: 'pointer' }}
              />
            </div>

            {/* Annual */}
            <div style={{
              background: '#fff', border: '2px solid #3b82f6', borderRadius: 12,
              padding: '28px 24px', position: 'relative',
            }}>
              <div style={{
                position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)',
                background: '#3b82f6', color: '#fff', fontSize: 11, fontWeight: 700,
                padding: '3px 12px', borderRadius: 999, letterSpacing: '0.06em', whiteSpace: 'nowrap',
              }}>
                SAVE 27%
              </div>
              <p style={{ fontSize: 13, fontWeight: 600, color: '#3b82f6', margin: '0 0 6px', letterSpacing: '0.04em' }}>PRO ANNUAL</p>
              <p style={{ fontSize: 36, fontWeight: 800, margin: '0 0 4px', letterSpacing: '-0.02em' }}>
                $79 <span style={{ fontSize: 14, fontWeight: 400, color: '#6b7280' }}>/yr</span>
              </p>
              <p style={{ fontSize: 14, color: '#6b7280', margin: '0 0 24px' }}>~$6.60/mo, billed annually.</p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {['Unlimited resumes', 'Unlimited AI bullets', 'GitHub import', 'Live preview', 'PDF export', 'Public shareable link'].map((f) => (
                  <li key={f} style={{ fontSize: 14, display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span style={{ color: '#22c55e', fontWeight: 700 }}>✓</span> {f}
                  </li>
                ))}
              </ul>
              <CheckoutButton
                priceId={process.env.NEXT_PUBLIC_STRIPE_PRICE_ANNUAL!}
                label="Get Pro Annual"
                style={{ ...ctaBtn, display: 'block', width: '100%', textAlign: 'center', border: 'none', cursor: 'pointer' }}
              />
            </div>

          </div>
        </div>
      </section>

      {/* CTA footer */}
      <section style={{ background: '#111', color: '#fff', textAlign: 'center', padding: '64px 24px' }}>
        <h2 style={{ fontSize: 32, fontWeight: 800, margin: '0 0 12px', letterSpacing: '-0.02em' }}>
          Ready to build yours?
        </h2>
        <p style={{ fontSize: 16, color: '#9ca3af', margin: '0 0 28px' }}>
          Free to start. Takes 5 minutes.
        </p>
        <a href="/signup" style={{ ...ctaBtn, background: '#fff', color: '#111' }}>
          Get started free →
        </a>
      </section>

      {/* Footer */}
      <footer style={{ textAlign: 'center', padding: '24px', fontSize: 13, color: '#9ca3af', borderTop: '1px solid #f3f4f6' }}>
        © {new Date().getFullYear()} DevCV. Built for engineers.
      </footer>

    </div>
  )
}

const ctaBtn: React.CSSProperties = {
  display: 'inline-block',
  padding: '10px 20px',
  background: '#3b82f6',
  color: '#fff',
  borderRadius: 8,
  fontSize: 14,
  fontWeight: 600,
  textDecoration: 'none',
}

const ghostBtn: React.CSSProperties = {
  display: 'inline-block',
  padding: '10px 20px',
  background: '#f3f4f6',
  color: '#374151',
  borderRadius: 8,
  fontSize: 14,
  fontWeight: 600,
  textDecoration: 'none',
}

const sectionTitle: React.CSSProperties = {
  fontSize: 28,
  fontWeight: 800,
  letterSpacing: '-0.02em',
  margin: '0 0 32px',
  textAlign: 'center',
}
