import { Routes, Route } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { PaymentReturnPage } from './pages/PaymentReturnPage'
import { PaymentCancelPage } from './pages/PaymentCancelPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/payment/return" element={<PaymentReturnPage />} />
      <Route path="/payment/cancel" element={<PaymentCancelPage />} />
    </Routes>
  )
}
