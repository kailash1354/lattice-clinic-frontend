// The main file. It remembers who is logged in, which page is
// showing, and all the clinic data. Pages only draw things;
// this file decides what happens when buttons are clicked.
//
// Demo Mode ON  = pretend data from demoData.js (no server needed)
// Demo Mode OFF = real calls to the backend API (see api.js)
import { useEffect, useState } from 'react'
import TopBar from './components/TopBar.jsx'
import Toast from './components/Toast.jsx'
import HomePage from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import PatientPage from './pages/PatientPage.jsx'
import DoctorPage from './pages/DoctorPage.jsx'
import { api, saveToken, clearToken } from './api.js'
import {
  demoDoctors, demoProfile, demoAppointments,
  demoDoctorInbox, demoReports, demoNotes,
} from './demoData.js'

export default function App() {
  const [page, setPage] = useState('home') // home | login | patient | doctor
  const [user, setUser] = useState(null)
  const [demoMode, setDemoMode] = useState(true)
  const [toast, setToast] = useState('')

  const [doctors, setDoctors] = useState(demoDoctors)
  const [profile, setProfile] = useState(demoProfile)
  const [appointments, setAppointments] = useState(demoAppointments)
  const [reports, setReports] = useState(demoReports)
  const [notes, setNotes] = useState(demoNotes)
  const [bookingDoctor, setBookingDoctor] = useState(null)

  // Show a small message, then hide it after 3 seconds.
  function showToast(message) {
    setToast(message)
    setTimeout(() => setToast(''), 3000)
  }

  // When Demo Mode turns OFF, try the real server once.
  // If it does not answer, turn Demo Mode back ON and say so.
  useEffect(() => {
    if (demoMode) return
    api.health()
      .then(() => showToast('Connected to the real backend'))
      .catch(() => {
        setDemoMode(true)
        showToast('Backend not reachable — Demo Mode back ON')
      })
  }, [demoMode])

  // ---------- Login / register / logout ----------
  async function handleLogin({ email, password, role }) {
    if (demoMode) {
      const demoUser = role === 'DOCTOR'
        ? { name: 'Dr. Ananya Deshpande', role, specialization: 'Cardiology' }
        : { name: demoProfile.name, role }
      setUser(demoUser)
      setAppointments(role === 'DOCTOR' ? demoDoctorInbox : demoAppointments)
      setPage(role === 'DOCTOR' ? 'doctor' : 'patient')
      showToast('Logged in (demo)')
      return
    }
    const data = await api.login({ email, password })
    saveToken(data.token)
    setUser(data.user)
    await loadRealData(data.user)
    setPage(data.user.role === 'DOCTOR' ? 'doctor' : 'patient')
  }

  async function handleRegister(form) {
    if (demoMode) {
      setUser({ name: form.name, role: form.role, specialization: form.specialization })
      setProfile({ ...demoProfile, name: form.name })
      setAppointments(form.role === 'DOCTOR' ? demoDoctorInbox : demoAppointments)
      setPage(form.role === 'DOCTOR' ? 'doctor' : 'patient')
      showToast('Account created (demo)')
      return
    }
    const data = await api.register(form)
    saveToken(data.token)
    setUser(data.user)
    await loadRealData(data.user)
    setPage(data.user.role === 'DOCTOR' ? 'doctor' : 'patient')
  }

  function handleLogout() {
    clearToken()
    setUser(null)
    setPage('home')
    showToast('Logged out')
  }

  // Pull real data from the backend after a real login.
  async function loadRealData(loggedInUser) {
    const [doctorList, myAppointments] = await Promise.all([
      api.searchDoctors(''),
      api.myAppointments(),
    ])
    setDoctors(doctorList.doctors || doctorList)
    setAppointments(myAppointments.appointments || myAppointments)
    if (loggedInUser.role === 'PATIENT') {
      const [myProfile, myReports] = await Promise.all([api.myProfile(), api.listReports()])
      setProfile({ name: loggedInUser.name, ...myProfile.profile })
      setReports(myReports.reports || myReports)
    }
  }

  // ---------- Patient actions ----------
  async function saveProfile(form) {
    if (!demoMode) await api.updateProfile(form)
    setProfile(form)
    showToast('Profile saved')
  }

  async function bookAppointment(doctor, date, reason) {
    if (!doctor || !date || !reason) return showToast('Pick a doctor, a date and a reason first')
    if (demoMode) {
      setAppointments([
        { id: Date.now(), doctorId: doctor.id, doctorName: doctor.name, specialization: doctor.specialization, patientName: profile.name, date, reason, status: 'REQUESTED' },
        ...appointments,
      ])
    } else {
      await api.bookAppointment({ doctorId: doctor.id, date, reason })
      await loadRealData(user)
    }
    showToast('Appointment requested — the doctor will reply by email')
  }

  async function uploadReport(title, file) {
    if (!title || !file) return showToast('Give the report a title and choose a file')
    if (file.size > 5 * 1024 * 1024) return showToast('File is bigger than 5 MB')
    if (demoMode) {
      setReports([{ id: Date.now(), title, fileName: file.name, uploadedOn: new Date().toISOString().slice(0, 10), size: Math.round(file.size / 1024) + ' KB' }, ...reports])
    } else {
      await api.uploadReport(title, file)
      await loadRealData(user)
    }
    showToast('Report uploaded')
  }

  function downloadReport(report) {
    if (demoMode) return showToast('Demo Mode: no real file to download')
    window.open((import.meta.env.VITE_API_URL || 'http://localhost:5000') + '/api/reports/' + report.id + '/download')
  }

  async function deleteReport(report) {
    if (!demoMode) await api.deleteReport(report.id)
    setReports(reports.filter((r) => r.id !== report.id))
    showToast('Report deleted')
  }

  // ---------- Doctor actions ----------
  async function changeStatus(appointment, status) {
    if (!demoMode) await api.changeStatus(appointment.id, status)
    setAppointments(appointments.map((a) => (a.id === appointment.id ? { ...a, status } : a)))
    showToast('Appointment ' + status.toLowerCase())
  }

  async function addNote(appointment, text) {
    if (!text.trim()) return showToast('Write the note first')
    if (!demoMode) await api.addNote(appointment.id, text)
    const newNote = { id: Date.now(), doctorName: user.name, text, date: new Date().toISOString().slice(0, 10) }
    setNotes({ ...notes, [appointment.id]: [...(notes[appointment.id] || []), newNote] })
    showToast('Note added')
  }

  // Clicking "Book" on a doctor card: patients go to their page
  // with that doctor already chosen; guests go to login first.
  function bookFromCard(doctor) {
    setBookingDoctor(doctor)
    if (user && user.role === 'PATIENT') setPage('patient')
    else if (!user) setPage('login')
    else showToast('Doctors cannot book appointments')
  }

  return (
    <div className="min-h-screen">
      <TopBar
        user={user}
        demoMode={demoMode}
        onToggleDemo={() => setDemoMode(!demoMode)}
        onGoHome={() => setPage('home')}
        onLoginClick={() => setPage('login')}
        onLogout={handleLogout}
      />

      {page === 'home' && <HomePage doctors={doctors} demoMode={demoMode} onBook={bookFromCard} />}
      {page === 'login' && <LoginPage onLogin={handleLogin} onRegister={handleRegister} demoMode={demoMode} />}
      {page === 'patient' && (
        <PatientPage
          profile={profile}
          appointments={appointments}
          reports={reports}
          notes={notes}
          doctors={doctors}
          bookingDoctor={bookingDoctor}
          setBookingDoctor={setBookingDoctor}
          onSaveProfile={saveProfile}
          onBook={bookAppointment}
          onUploadReport={uploadReport}
          onDownloadReport={downloadReport}
          onDeleteReport={deleteReport}
        />
      )}
      {page === 'doctor' && user && (
        <DoctorPage
          user={user}
          appointments={appointments}
          notes={notes}
          onChangeStatus={changeStatus}
          onAddNote={addNote}
        />
      )}

      {/* The colophon: a quiet closing line, like the last page
          of a printed journal. */}
      <footer className="bg-forest text-paper">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 sm:flex-row sm:items-end sm:justify-between sm:px-10">
          <div>
            <p className="display text-3xl font-medium">
              Lattice <span className="font-normal italic text-clay">Clinic</span>
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-paper/70">
              Care, thoughtfully arranged. Built by Kailash Aghav —
              Node.js, Express and MySQL behind the page.
            </p>
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-paper/60">
            Pune · Patients &amp; doctors, one journal
          </p>
        </div>
      </footer>
      <Toast message={toast} />
    </div>
  )
}
