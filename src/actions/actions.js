import api from './API'

export function getEvents() {
  return api.get('/events').then((res) => res.data)
}
export function addEvent(body) {
  return api.post('/events', body).then((res) => res.data)
}
export function updateEvent(id, body) {
  return api.put(`/events/${id}`, body).then((res) => res.data)
}
export function deleteEvent(id) {
  return api.delete(`/events/${id}`)
}

export function getMe() {
  return api.get('/me').then((res) => res.data)
}
export function saveFavorites(favorites) {
  return api.put('/me/favorites', { favorites }).then((res) => res.data)
}
export function addResult(body) {
  return api.post('/me/results', body).then((res) => res.data)
}
