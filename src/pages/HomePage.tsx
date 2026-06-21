import { useMemo, useState } from 'react'
import { createBillOrder, type Network } from '../api/billOrders'
import { NETWORKS, QUICK_AMOUNTS } from '../data/networks'

function StepBadge({ index, done }: Readonly<{ index: number; done: boolean }>) {
  return (
    <span
      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors ${
        done ? 'bg-securepay-600 text-white' : 'bg-securepay-100 text-securepay-700'
      }`}
    >
      {done ? '✓' : index}
    </span>
  )
}

export function HomePage() {
  const [network, setNetwork] = useState<Network | null>(null)
  const [phone, setPhone] = useState('')
  const [amount, setAmount] = useState<number | ''>('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const selectedNetwork = useMemo(
    () => NETWORKS.find((n) => n.id === network) ?? null,
    [network],
  )

  const phoneValid = /^0\d{10}$/.test(phone.replace(/\s/g, ''))
  const amountValid = typeof amount === 'number' && amount >= 50
  const canPay = !!network && phoneValid && amountValid && !loading

  async function handlePay(e: React.FormEvent) {
    e.preventDefault()
    if (!canPay || !network || typeof amount !== 'number') return
    setError(null)
    setLoading(true)

    try {
      const result = await createBillOrder({
        phone: phone.replace(/\s/g, ''),
        network,
        amount,
      })

      if (!result.success || !result.data?.checkoutUrl) {
        throw new Error(result.message ?? 'Failed to start payment')
      }

      window.location.href = result.data.checkoutUrl
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
      setLoading(false)
    }
  }

  return (
    <main className="mx-auto mt-8 mb-16 max-w-lg px-4">
      <div className="mb-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-securepay-600">
          SecurePay Demo
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900">Buy Airtime</h1>
        <p className="mt-2 text-sm text-zinc-500">
          Pick a network, enter your number, choose an amount.
        </p>
      </div>

      <form onSubmit={handlePay} className="space-y-4">
        {/* Step 1 — Network */}
        <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-zinc-100">
          <div className="mb-4 flex items-center gap-2">
            <StepBadge index={1} done={!!network} />
            <h2 className="text-sm font-semibold text-zinc-800">Choose network</h2>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {NETWORKS.map((n) => {
              const selected = network === n.id
              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => setNetwork(n.id)}
                  aria-pressed={selected}
                  className={`group relative flex items-center gap-3 rounded-xl border-2 p-3 text-left transition-all ${
                    selected
                      ? `${n.selectedClass} ring-4`
                      : 'border-zinc-200 bg-white hover:border-zinc-300 hover:bg-zinc-50'
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-sm font-bold uppercase ${n.badgeClass}`}
                  >
                    {n.badge}
                  </span>
                  <span className="font-semibold text-zinc-800">{n.name}</span>
                  {selected && (
                    <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-securepay-600 text-[10px] text-white">
                      ✓
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </section>

        {/* Step 2 — Phone */}
        <section
          className={`rounded-2xl bg-white p-5 shadow-sm ring-1 ring-zinc-100 transition-opacity ${
            network ? '' : 'pointer-events-none opacity-50'
          }`}
        >
          <div className="mb-4 flex items-center gap-2">
            <StepBadge index={2} done={phoneValid} />
            <h2 className="text-sm font-semibold text-zinc-800">Phone number</h2>
          </div>

          <div
            className={`flex items-center gap-2 rounded-xl border-2 px-3 transition-colors ${
              phone && !phoneValid
                ? 'border-red-300 focus-within:border-red-400'
                : 'border-zinc-200 focus-within:border-securepay-500'
            }`}
          >
            <span className="text-lg">📱</span>
            <input
              type="tel"
              inputMode="numeric"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-transparent py-3 text-lg tracking-wide outline-none placeholder:text-zinc-300"
              placeholder="0801 234 5678"
            />
            {phoneValid && <span className="text-green-600">✓</span>}
          </div>
          {phone && !phoneValid && (
            <p className="mt-2 text-xs text-red-600">Enter a valid 11-digit number (e.g. 08012345678).</p>
          )}
        </section>

        {/* Step 3 — Amount */}
        <section
          className={`rounded-2xl bg-white p-5 shadow-sm ring-1 ring-zinc-100 transition-opacity ${
            phoneValid ? '' : 'pointer-events-none opacity-50'
          }`}
        >
          <div className="mb-4 flex items-center gap-2">
            <StepBadge index={3} done={amountValid} />
            <h2 className="text-sm font-semibold text-zinc-800">Amount</h2>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {QUICK_AMOUNTS.map((a) => {
              const selected = amount === a
              return (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAmount(a)}
                  className={`rounded-xl border-2 py-3 text-sm font-semibold transition-all ${
                    selected
                      ? 'border-securepay-600 bg-securepay-50 text-securepay-700 ring-4 ring-securepay-600/20'
                      : 'border-zinc-200 text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50'
                  }`}
                >
                  ₦{a.toLocaleString()}
                </button>
              )
            })}
          </div>

          <div className="mt-3">
            <label htmlFor="custom-amount" className="mb-1 block text-xs font-medium text-zinc-500">
              Or enter a custom amount
            </label>
            <div className="flex items-center gap-2 rounded-xl border-2 border-zinc-200 px-3 focus-within:border-securepay-500">
              <span className="text-lg font-semibold text-zinc-400">₦</span>
              <input
                id="custom-amount"
                type="number"
                min={50}
                step={50}
                value={amount}
                onChange={(e) =>
                  setAmount(e.target.value === '' ? '' : Number(e.target.value))
                }
                className="w-full bg-transparent py-3 text-lg outline-none placeholder:text-zinc-300"
                placeholder="500"
              />
            </div>
            {amount !== '' && !amountValid && (
              <p className="mt-2 text-xs text-red-600">Minimum amount is ₦50.</p>
            )}
          </div>
        </section>

        {error && (
          <p
            className="animate-pop-in rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-100"
            role="alert"
          >
            {error}
          </p>
        )}

        {/* Summary + CTA */}
        <div className="sticky bottom-4 rounded-2xl bg-securepay-600 p-4 shadow-lg shadow-securepay-600/20">
          <div className="mb-3 flex items-center justify-between text-sm text-securepay-100">
            <span>
              {selectedNetwork ? `${selectedNetwork.name} airtime` : 'Select a network'}
            </span>
            <span className="text-lg font-bold text-white">
              {amountValid ? `₦${amount.toLocaleString()}` : '₦0'}
            </span>
          </div>
          <button
            type="submit"
            disabled={!canPay}
            className="w-full rounded-xl bg-white py-3.5 font-semibold text-securepay-700 transition-all hover:bg-securepay-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? 'Starting checkout…' : 'Pay securely'}
          </button>
        </div>
      </form>
    </main>
  )
}
