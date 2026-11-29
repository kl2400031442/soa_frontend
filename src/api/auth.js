import { api } from './client'

export async function login({ username, password }) {
  const { data } = await api.post('/auth/login', {
    username: String(username ?? '').trim(),
    password,
  })
  return data
}

export async function register({ username, password, email, role }) {
  const { data } = await api.post('/auth/register', {
    username: String(username ?? '').trim(),
    password,
    email: String(email ?? '').trim().toLowerCase(),
    role,
  })
  return data
}
