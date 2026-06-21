/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BFF_BASE_URL: string
  readonly VITE_CHECKOUT_BASE_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
