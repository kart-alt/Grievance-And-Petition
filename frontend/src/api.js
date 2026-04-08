const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000/api'

export function getToken(){
  return localStorage.getItem('token')
}

async function request(path, opts = {}){
  opts = Object.assign({}, opts)
  opts.headers = Object.assign({}, opts.headers || {})
  // attach JSON content type if not form data
  if (!opts.headers['Content-Type'] && !(opts.body instanceof FormData)) opts.headers['Content-Type'] = 'application/json'
  const token = getToken()
  if (token) opts.headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(`${API_BASE}${path}`, opts)
  if (res.status === 401) {
    // clear stored auth and redirect to login
    try{ localStorage.removeItem('token'); localStorage.removeItem('user'); }catch(e){ console.log('clear error:', e); }
    try{ window.location.href = '/login' }catch(e){ console.log('redirect error:', e); }
    throw new Error('Unauthorized')
  }
  if (!res.ok) throw new Error(await res.text())
  // handle empty body
  const txt = await res.text()
  try { return txt ? JSON.parse(txt) : {} } catch(e){ return txt }
}

export async function login(email, password){
  return request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })
}

export async function listGrievances(params = {}){
  const queryString = new URLSearchParams(params).toString()
  return request(`/grievances${queryString ? '?' + queryString : ''}`)
}

export async function submitGrievance(payload){
  return request('/grievances', { method: 'POST', body: JSON.stringify(payload) })
}

export async function mlPredict(text){
  return request('/ml/predict', { method: 'POST', body: JSON.stringify({ text }) })
}

export async function listPetitions(params = {}){
  const queryString = new URLSearchParams(params).toString()
  return request(`/petitions${queryString ? '?' + queryString : ''}`)
}

export async function createPetition(payload){
  return request('/petitions', { method: 'POST', body: JSON.stringify(payload) })
}

export async function signPetition(id, data){
  return request(`/petitions/${id}/sign`, { method: 'POST', body: JSON.stringify(data) })
}

// Notifications
export async function getNotifications(){
  return request('/notifications')
}

export async function getUnreadCount(){
  return request('/notifications/count/unread')
}

export async function markNotificationRead(id){
  return request(`/notifications/${id}/read`, { method: 'POST' })
}

export async function deleteNotification(id){
  return request(`/notifications/${id}`, { method: 'DELETE' })
}

export async function markAllNotificationsRead(){
  return request('/notifications/mark-all-read', { method: 'POST' })
}

// expose raw request for admin pages
export async function rawRequest(path, opts){ return request(path, opts) }

export default { login, listGrievances, submitGrievance, listPetitions, signPetition, getToken, rawRequest }
