import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
})

export function getErrorText(error) {
  if (error.response) {
    return error.response.data?.message || `Request failed: ${error.response.status}`
  }
  return 'The server is not responding'
}

export default api
