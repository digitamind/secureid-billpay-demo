import type { Network } from '../api/billOrders'

export interface NetworkOption {
  id: Network
  name: string
  /** Short label shown in the logo badge. */
  badge: string
  /** Tailwind classes for the logo badge background + text. */
  badgeClass: string
  /** Ring/border color when the card is selected. */
  selectedClass: string
}

export const NETWORKS: NetworkOption[] = [
  {
    id: 'MTN',
    name: 'MTN',
    badge: 'MTN',
    badgeClass: 'bg-yellow-400 text-zinc-900',
    selectedClass: 'border-yellow-400 ring-yellow-400/30 bg-yellow-50',
  },
  {
    id: 'AIRTEL',
    name: 'Airtel',
    badge: 'air',
    badgeClass: 'bg-red-600 text-white',
    selectedClass: 'border-red-500 ring-red-500/30 bg-red-50',
  },
  {
    id: 'GLO',
    name: 'Glo',
    badge: 'glo',
    badgeClass: 'bg-green-500 text-white',
    selectedClass: 'border-green-500 ring-green-500/30 bg-green-50',
  },
  {
    id: '9MOBILE',
    name: '9mobile',
    badge: '9',
    badgeClass: 'bg-emerald-800 text-white',
    selectedClass: 'border-emerald-700 ring-emerald-700/30 bg-emerald-50',
  },
]

export const QUICK_AMOUNTS = [100, 200, 500, 1000, 2000, 5000]
