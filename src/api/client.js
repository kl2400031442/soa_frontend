import axios from 'axios'

// Keep browser requests same-origin in development; Vite forwards these paths to the gateway.
// In development, keep requests same-origin so Vite forwards them to the gateway.
// Production can set VITE_API_BASE_URL to the deployed gateway origin.
export const api = axios.create({
  baseURL: import.meta.env.DEV ? '' : import.meta.env.VITE_API_BASE_URL || '',
})
api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('exam-token')
  if (token && !config.url?.startsWith('/auth/')) config.headers.Authorization = `Bearer ${token}`
  return config
})

export function errorMessage(error) {
  if (!error.response && error.code === 'ERR_NETWORK') return 'Cannot reach the API Gateway. Confirm the backend services are running at http://localhost:8080.'
  return error.response?.data?.message || error.response?.data?.error || error.message || 'Something went wrong.'
}
