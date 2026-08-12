export const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

export const apiUrl = (path) => {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  return `${API_BASE_URL}${normalizedPath}`
}

export const getAuthToken = () => localStorage.getItem('token')

export const authHeaders = (extraHeaders = {}) => {
  const token = getAuthToken()

  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extraHeaders,
  }
}