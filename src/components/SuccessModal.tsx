import type { Network } from '../api/billOrders'

interface SuccessModalProps {
  phone: string
  network: Network
  amount: number
  message: string
  transactionReference?: string | null
  onClose: () => void
}

export function SuccessModal({
  phone,
  network,
  amount,
  message,
  transactionReference,
  onClose,
}: SuccessModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-title"
    >
      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-2xl">
          ✓
        </div>
        <h2 id="success-title" className="text-xl font-semibold text-zinc-900">
          Payment successful
        </h2>
        <p className="mt-2 text-zinc-600">{message}</p>
        <dl className="mt-4 space-y-2 rounded-lg bg-zinc-50 p-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-zinc-500">Phone</dt>
            <dd className="font-medium">{phone}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-zinc-500">Network</dt>
            <dd className="font-medium">{network}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-zinc-500">Amount</dt>
            <dd className="font-medium">₦{amount.toLocaleString()}</dd>
          </div>
          {transactionReference && (
            <div className="flex justify-between gap-4">
              <dt className="shrink-0 text-zinc-500">Reference</dt>
              <dd className="truncate font-mono text-xs">{transactionReference}</dd>
            </div>
          )}
        </dl>
        <p className="mt-4 text-sm text-emerald-700">
          Your airtime has been delivered. This simulates the customer receiving value after
          payment.
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full rounded-lg bg-securepay-600 py-3 font-medium text-white hover:bg-securepay-700"
        >
          Done
        </button>
      </div>
    </div>
  )
}
