'use client'

interface Props {
  priceId: string
  label?: string
  style?: React.CSSProperties
}

export function CheckoutButton({ priceId, label = 'Get started', style }: Props) {
  async function handleClick() {
    const res = await fetch('/api/stripe/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ priceId }),
    })
    const { url } = await res.json()
    window.location.href = url
  }

  return (
    <button onClick={handleClick} style={style}>
      {label}
    </button>
  )
}
