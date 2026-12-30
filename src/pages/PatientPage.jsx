// The patient's home after logging in. Four simple sections:
// 1) My health profile   2) My appointments
// 3) Book a new visit    4) My medical reports + doctor notes
import { useState } from 'react'
import { Upload, Download, Trash2, NotebookPen } from 'lucide-react'
import StatusChip from '../components/StatusChip.jsx'

const cardClass = 'rounded-3xl border border-teal-deep/10 bg-white p-6 shadow-sm'
const inputClass = 'w-full rounded-2xl border border-teal-deep/20 px-4 py-2.5 text-sm outline-none focus:border-teal-deep'
const labelClass = 'mb-1 block text-xs font-bold uppercase tracking-wider text-ink-soft'

export default function PatientPage(props) {
  const { profile, appointments, reports, notes, doctors, bookingDoctor, setBookingDoctor } = props
  const [profileForm, setProfileForm] = useState(profile)
  const [date, setDate] = useState('')
  const [reason, setReason] = useState('')
  const [reportTitle, setReportTitle] = useState('')
  const [reportFile, setReportFile] = useState(null)

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-serif text-3xl font-semibold sm:text-4xl">Hello, {profile.name.split(' ')[0]}</h1>
      <p className="mt-1 text-sm text-ink-soft">Your profile, appointments and reports — all in one place.</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        {/* ---------- 1. Health profile ---------- */}
        <section className={`${cardClass} lg:col-span-2`}>
          <h2 className="font-serif text-xl font-semibold">My health profile</h2>
          <div className="mt-5 space-y-4">
            <div>
              <label className={labelClass}>Date of birth</label>
              <input type="date" className={inputClass} value={profileForm.dateOfBirth || ''}
                onChange={(e) => setProfileForm({ ...profileForm, dateOfBirth: e.target.value })} />
            </div>
            <div>
              <label className={labelClass}>Blood group</label>
              <select className={inputClass} value={profileForm.bloodGroup || ''}
                onChange={(e) => setProfileForm({ ...profileForm, bloodGroup: e.target.value })}>
                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((group) => (
                  <option key={group}>{group}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Allergies</label>
              <input className={inputClass} value={profileForm.allergies || ''} placeholder="e.g. Dust, peanuts"
                onChange={(e) => setProfileForm({ ...profileForm, allergies: e.target.value })} />
            </div>
            <button onClick={() => props.onSaveProfile(profileForm)}
              className="rounded-full bg-teal-deep px-6 py-2.5 text-sm font-semibold text-white hover:bg-teal-deep/90">
              Save profile
            </button>
          </div>
        </section>

        {/* ---------- 2. Book a visit ---------- */}
        <section className={`${cardClass} lg:col-span-3`}>
          <h2 className="font-serif text-xl font-semibold">Book an appointment</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Doctor</label>
              <select className={inputClass} value={bookingDoctor?.id || ''}
                onChange={(e) => setBookingDoctor(doctors.find((d) => d.id === Number(e.target.value)))}>
                <option value="" disabled>Choose a doctor</option>
                {doctors.map((doctor) => (
                  <option key={doctor.id} value={doctor.id}>{doctor.name} — {doctor.specialization}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Date</label>
              <input type="date" className={inputClass} value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass}>Reason for visit</label>
              <input className={inputClass} value={reason} placeholder="e.g. Chest tightness while climbing stairs"
                onChange={(e) => setReason(e.target.value)} />
            </div>
          </div>
          <button
            onClick={() => props.onBook(bookingDoctor, date, reason)}
            className="mt-5 rounded-full bg-amber-warm px-6 py-2.5 text-sm font-semibold text-white hover:opacity-90"
          >
            Request appointment
          </button>
          <p className="mt-2 text-xs text-ink-soft">The doctor gets an email and accepts or declines your request.</p>
        </section>
      </div>

      {/* ---------- 3. My appointments + notes ---------- */}
      <section className={`${cardClass} mt-6`}>
        <h2 className="font-serif text-xl font-semibold">My appointments</h2>
        {appointments.length === 0 ? (
          <p className="mt-4 text-sm text-ink-soft">No appointments yet. Book your first visit above.</p>
        ) : (
          <ul className="mt-4 divide-y divide-dashed divide-teal-deep/15">
            {appointments.map((appointment) => (
              <li key={appointment.id} className="py-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold">{appointment.doctorName} <span className="font-normal text-ink-soft">· {appointment.specialization}</span></p>
                    <p className="text-sm text-ink-soft">{appointment.date} — {appointment.reason}</p>
                  </div>
                  <StatusChip status={appointment.status} />
                </div>
                {/* Doctor notes, if the doctor wrote any. Patients can only read them. */}
                {(notes[appointment.id] || []).map((note) => (
                  <div key={note.id} className="mt-3 flex gap-3 rounded-2xl bg-teal-soft/70 px-4 py-3 text-sm">
                    <NotebookPen size={17} className="mt-0.5 shrink-0 text-teal-deep" />
                    <p><span className="font-semibold">{note.doctorName}:</span> {note.text}</p>
                  </div>
                ))}
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ---------- 4. Medical reports ---------- */}
      <section className={`${cardClass} mt-6`}>
        <h2 className="font-serif text-xl font-semibold">My medical reports</h2>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <input className={inputClass} placeholder="Report title (e.g. Blood Test)" value={reportTitle}
            onChange={(e) => setReportTitle(e.target.value)} />
          <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="text-sm"
            onChange={(e) => setReportFile(e.target.files[0])} />
          <button onClick={() => props.onUploadReport(reportTitle, reportFile)}
            className="flex shrink-0 items-center gap-2 rounded-full bg-teal-deep px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-deep/90">
            <Upload size={16} /> Upload
          </button>
        </div>
        <p className="mt-2 text-xs text-ink-soft">PDF, JPG or PNG only, maximum 5 MB. One report at a time.</p>

        {reports.length === 0 ? (
          <p className="mt-5 text-sm text-ink-soft">No reports uploaded yet.</p>
        ) : (
          <ul className="mt-5 space-y-3">
            {reports.map((report) => (
              <li key={report.id} className="flex items-center justify-between rounded-2xl border border-teal-deep/10 px-4 py-3">
                <div>
                  <p className="text-sm font-semibold">{report.title}</p>
                  <p className="text-xs text-ink-soft">{report.fileName} · {report.size} · {report.uploadedOn}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => props.onDownloadReport(report)} title="Download"
                    className="rounded-full border border-teal-deep/20 p-2 hover:bg-teal-soft"><Download size={16} /></button>
                  <button onClick={() => props.onDeleteReport(report)} title="Delete"
                    className="rounded-full border border-red-200 p-2 text-red-600 hover:bg-red-50"><Trash2 size={16} /></button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}
