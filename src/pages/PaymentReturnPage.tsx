import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { fulfillBillOrder, FulfillError, type Network } from '../api/billOrders'
import { SuccessModal } from '../components/SuccessModal'

export function PaymentReturnPage() {
  const [params] = useSearchParams()
  const status = params.get('status')
  const sessionId = params.get('sessionId')
  const orderId = params.get('orderId')
  const transactionReference = params.get('transactionReference')

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [paymentCompleted, setPaymentCompleted] = useState(false)
  const [success, setSuccess] = useState<{
    phone: string
    network: Network
    amount: number
    message: string
  } | null>(null)

  useEffect(() => {
    if (status !== 'success') {
      setLoading(false)
      if (status === 'cancelled') {
        setError('Payment was cancelled.')
      } else if (status) {
        setError(`Unexpected payment status: ${status}`)
      } else {
        setError('Missing payment status in return URL.')
      }
      return
    }

    if (!orderId || !sessionId) {
      setLoading(false)
      setError('Missing orderId or sessionId in return URL.')
      return
    }

    let cancelled = false

    async function fulfill() {
      try {
        const result = await fulfillBillOrder(orderId!, sessionId!)
        if (cancelled) return

        if (!result.success || !result.data) {
          throw new Error(result.message ?? 'Fulfillment failed')
        }

        setSuccess({
          phone: result.data.order.phone,
          network: result.data.order.network,
          amount: result.data.order.amount,
          message: result.data.message ?? 'Airtime delivered successfully',
        })
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Fulfillment failed')
          if (err instanceof FulfillError) {
            setPaymentCompleted(err.paymentCompleted)
          }
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    void fulfill()
    return () => {
      cancelled = true
    }
  }, [status, sessionId, orderId])

  if (loading) {
    return (
      <main className="mx-auto mt-16 max-w-md px-4 text-center">
        <div className="rounded-xl bg-white p-8 shadow-sm">
          <p className="text-zinc-600">Confirming payment and delivering airtime…</p>
        </div>
      </main>
    )
  }

  if (error) {
    return (
      <main className="mx-auto mt-16 max-w-md px-4">
        <div className="rounded-xl bg-white p-8 shadow-sm">
          <h1 className="text-xl font-semibold text-zinc-900">
            {paymentCompleted ? 'Payment received' : 'Something went wrong'}
          </h1>
          {paymentCompleted && (
            <p className="mt-2 text-amber-700">
              Your card payment succeeded, but airtime delivery failed. Check your Securepay JWT
              and wallet balance, then contact support with your transaction reference.
            </p>
          )}
          <p className={`mt-2 ${paymentCompleted ? 'text-zinc-600' : 'text-red-700'}`}>{error}</p>
          <Link
            to="/"
            className="mt-6 inline-block rounded-lg bg-securepay-600 px-4 py-2 text-white hover:bg-securepay-700"
          >
            Back to home
          </Link>
        </div>
      </main>
    )
  }

  if (success) {
    return (
      <>
        <SuccessModal
          phone={success.phone}
          network={success.network}
          amount={success.amount}
          message={success.message}
          transactionReference={transactionReference}
          onClose={() => {
            window.location.href = '/'
          }}
        />
        <main className="mx-auto mt-16 max-w-md px-4 text-center opacity-30">
          <p>Processing complete.</p>
        </main>
      </>
    )
  }

  return null
}
