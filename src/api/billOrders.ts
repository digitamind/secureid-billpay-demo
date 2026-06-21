import { apiUrl } from '../config'

export type Network = 'MTN' | 'AIRTEL' | 'GLO' | '9MOBILE'

export interface CreateBillOrderResponse {
  success: boolean
  message?: string
  data?: {
    orderId: string
    sessionId: string
    checkoutUrl: string
    amount: number
    currency: string
    description: string
  }
}

export interface FulfillResponse {
  success: boolean
  message?: string
  data?: {
    order: {
      orderId: string
      phone: string
      network: Network
      amount: number
      fulfillmentStatus: string
      paymentStatus: string
    }
    message?: string
    paymentCompleted?: boolean
    vend?: unknown
  }
}

export class FulfillError extends Error {
  paymentCompleted: boolean

  constructor(message: string, paymentCompleted = false) {
    super(message)
    this.paymentCompleted = paymentCompleted
  }
}

export async function createBillOrder(input: {
  phone: string
  network: Network
  amount: number
}): Promise<CreateBillOrderResponse> {
  const response = await fetch(apiUrl('/api/bill-orders'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })
  return response.json() as Promise<CreateBillOrderResponse>
}

export async function fulfillBillOrder(
  orderId: string,
  sessionId: string,
): Promise<FulfillResponse> {
  const response = await fetch(apiUrl(`/api/bill-orders/${orderId}/fulfill`), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sessionId }),
  })
  const body = (await response.json()) as FulfillResponse
  if (!response.ok || !body.success) {
    throw new FulfillError(
      body.message ?? 'Fulfillment failed',
      body.data?.paymentCompleted === true,
    )
  }
  return body
}
