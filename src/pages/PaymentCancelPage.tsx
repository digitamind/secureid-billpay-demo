import { Link } from 'react-router-dom'

export function PaymentCancelPage() {
  return (
    <main className="mx-auto mt-16 max-w-md px-4">
      <div className="rounded-xl bg-white p-8 shadow-sm text-center">
        <h1 className="text-xl font-semibold text-zinc-900">Payment cancelled</h1>
        <p className="mt-2 text-zinc-600">No charge was made. You can try again when ready.</p>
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
