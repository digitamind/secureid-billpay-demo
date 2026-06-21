# SecurePay Bill Payment Demo

React demo for buying airtime: **SecureID checkout** for card payment, **Securepay Bill Payment API** for vending.

## Prerequisites

1. **secureidpgbackend** on `http://localhost:16767`
2. **secureid-checkout** on `http://localhost:5173`
3. **secureid-billpay-demo-bff** on `http://localhost:3001`

## Setup

```bash
cp .env.example .env
npm install
npm run dev
```

Demo app: `http://localhost:5174`

## Flow

1. Enter phone, network, amount → **Pay bill**
2. BFF creates a payment session and redirects to checkout
3. Complete card payment on checkout
4. Return to demo → BFF vends airtime → success modal

## Credentials

Configure the BFF `.env` (see `../secureid-billpay-demo-bff/.env.example`).
