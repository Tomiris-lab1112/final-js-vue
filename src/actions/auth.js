import api from './API'

export async function loginUser(body) {
  const res = await api.post('/login', body)
  return res.data
}

export async function registerUser(body) {
  const res = await api.post('/register', body)
  return res.data
}
