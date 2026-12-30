// This file talks to the real backend server.
// Every function here matches one endpoint in the backend README.
// If Demo Mode is ON, the app does not call these at all.

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

// The login token is kept in the browser, like a hall pass.
export function saveToken(token) {
  localStorage.setItem('lattice-token', token)
}
export function getToken() {
  return localStorage.getItem('lattice-token')
}
export function clearToken() {
  localStorage.removeItem('lattice-token')
}

// One helper that sends a request and returns the answer as JSON.
// If the server says "error", we throw so the page can show a toast.
async function request(path, options = {}) {
  const response = await fetch(API_URL + path, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(getToken() ? { Authorization: 'Bearer ' + getToken() } : {}),
      ...options.headers,
    },
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.message || 'Something went wrong')
  return data
}

export const api = {
  health: () => request('/api/health'),
  register: (body) => request('/api/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  login: (body) => request('/api/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  searchDoctors: (word) => request('/api/doctors?specialization=' + encodeURIComponent(word || '')),
  myProfile: () => request('/api/patients/me/profile'),
  updateProfile: (body) => request('/api/patients/me/profile', { method: 'PUT', body: JSON.stringify(body) }),
  patientProfile: (id) => request('/api/patients/' + id + '/profile'),
  bookAppointment: (body) => request('/api/appointments', { method: 'POST', body: JSON.stringify(body) }),
  myAppointments: () => request('/api/appointments'),
  changeStatus: (id, status) =>
    request('/api/appointments/' + id + '/status', { method: 'PATCH', body: JSON.stringify({ status }) }),
  addNote: (id, text) =>
    request('/api/appointments/' + id + '/notes', { method: 'POST', body: JSON.stringify({ note: text }) }),
  getNotes: (id) => request('/api/appointments/' + id + '/notes'),
  listReports: () => request('/api/reports'),
  deleteReport: (id) => request('/api/reports/' + id, { method: 'DELETE' }),

  // Uploading a file needs a special form, not JSON.
  uploadReport: async (title, file) => {
    const form = new FormData()
    form.append('title', title)
    form.append('report', file)
    const response = await fetch(API_URL + '/api/reports', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + getToken() },
      body: form,
    })
    const data = await response.json().catch(() => ({}))
    if (!response.ok) throw new Error(data.message || 'Upload failed')
    return data
  },
}
