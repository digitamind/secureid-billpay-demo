import { getRuntimeConfig } from './config/runtimeConfig'

function resolveBffBaseUrl(): string {
  const runtime = getRuntimeConfig().bffBaseUrl
  const runtimeConfigured = runtime === undefined || runtime === null ? '' : String(runtime).trim()
  if (runtimeConfigured !== '') {
    return runtimeConfigured.replace(/\/$/, '')
  }
  const vite = import.meta.env.VITE_BFF_BASE_URL
  const configured = (vite === undefined || vite === null ? '' : String(vite)).trim()
  if (configured !== '') {
    return configured.replace(/\/$/, '')
  }
  return ''
}

export function apiUrl(path: string): string {
  const base = resolveBffBaseUrl()
  return `${base}${path}`
}
