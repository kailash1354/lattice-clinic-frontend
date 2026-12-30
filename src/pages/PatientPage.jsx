// The patient's home after logging in, set like a personal
// health journal: a big greeting, numbers that matter, then
// four numbered sections split by hairlines, not boxes.
// 01 profile · 02 book a visit · 03 appointments · 04 reports
import { useState } from 'react'
import { ArrowRight, Download, Trash2, Upload } from 'lucide-react'
import StatusChip from '../components/StatusChip.jsx'
import SectionHead from '../components/SectionHead.jsx'

const labelClass = 'eyebrow mb-1 block text-ink-soft'

export default function PatientPage(props) {
  const { profile, appointments, reports, notes, doctors, bookingDoctor, setBookingDoctor } = props
  const [profileForm, setProfileForm] = useState(profile)
  const [date, setDate] = useState('')
  const [reason, setReason] = useState('')
  const [reportTitle, setReportTitle] = useState('')
  const [reportFile, setReportFile] = useState(null)

  // The three numbers at the top, counted from real data.
  const upcoming = appointments.filter((a) => a.status === 'ACCEPTED' || a.status === 'REQUESTED').length
  const stats = [
    { value: upcoming, label: 'Visits ahead' },
    { value: reports.length, label: 'Reports kept' },
    { value: profileForm.bloodGroup || '—', label: 'Blood group' },
  ]

  return (
    <main className="mx-auto max-w-7xl px-5 pb-20 pt-12 sm:px-10 sm:pt-16">
      {/* ---------- Greeting + numbers ---------- */}
      <p className="rise eyebrow flex items-center gap-4 text-clay">
        Your health journal
        <span className="h-px w-16 bg-clay/60" />
      </p>
      <h1 className="rise rise-1 display mt-5 text-5xl font-medium leading-[1.02] text-forest sm:text-6xl">
        Hello, <span className="font-normal italic text-clay">{profile.name.split(' ')[0]}.</span>
      </h1>

      <div className="rise rise-2 mt-12 grid grid-cols-3 border-y border-forest">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`py-6 ${index > 0 ? 'border-l border-line pl-5 sm:pl-8' : ''}`}
          >
            <p className="display text-4xl font-medium text-forest sm:text-5xl">{stat.value}</p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* ---------- 01 profile + 02 book, side by side ---------- */}
      <div className="mt-16 grid gap-14 lg:grid-cols-2">
        <section>
          <SectionHead number="01" label="Health profile" title="The essentials" />
          <div className="mt-8 space-y-7">
            <div>
              <label className={labelClass}>Date of birth</label>
              <input type="date" className="field" value={profileForm.dateOfBirth || ''}
                onChange={(e) => setProfileForm({ ...profileForm, dateOfBirth: e.target.value })} />
            </div>
            <div>
              <label className={labelClass}>Blood group</label>
              <select className="field" value={profileForm.bloodGroup || ''}
                onChange={(e) => setProfileForm({ ...profileForm, bloodGroup: e.target.value })}>
                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((group) => (
                  <option key={group}>{group}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Allergies</label>
              <input className="field" value={profileForm.allergies || ''} placeholder="e.g. Dust, peanuts"
                onChange={(e) => setProfileForm({ ...profileForm, allergies: e.target.value })} />
            </div>
            <button
              onClick={() => props.onSaveProfile(profileForm)}
              className="sweep text-[11px] font-semibold uppercase tracking-[0.2em] text-forest"
            >
              Save profile
            </button>
            <p className="max-w-sm text-sm leading-relaxed text-ink-soft">
              Only a doctor who has accepted your appointment can read this.
            </p>
          </div>
        </section>

        <section>
          <SectionHead number="02" label="Book a visit" title="Request an appointment" />
          <div className="mt-8 space-y-7">
            <div>
              <label className={labelClass}>Doctor</label>
              <select className="field" value={bookingDoctor?.id || ''}
                onChange={(e) => setBookingDoctor(doctors.find((d) => d.id === Number(e.target.value)))}>
                <option value="" disabled>Choose a doctor</option>
                {doctors.map((doctor) => (
                  <option key={doctor.id} value={doctor.id}>{doctor.name} — {doctor.specialization}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Date</label>
              <input type="date" className="field" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div>
              <label className={labelClass}>Reason for visit</label>
              <input className="field" value={reason} placeholder="e.g. Chest tightness while climbing stairs"
                onChange={(e) => setReason(e.target.value)} />
            </div>
            <button
              onClick={() => props.onBook(bookingDoctor, date, reason)}
              className="group flex items-center gap-3 bg-forest px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-paper transition hover:bg-clay"
            >
              Request appointment
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </button>
            <p className="text-sm text-ink-soft">
              The doctor gets an email and accepts or declines your request.
            </p>
          </div>
        </section>
      </div>

      {/* ---------- 03 appointments + doctor notes ---------- */}
      <section className="mt-20">
        <SectionHead
          number="03"
          label="Appointments"
          title="Your visits, past and ahead"
          aside={appointments.length + ' in the journal'}
        />
        {appointments.length === 0 ? (
          <p className="mt-8 border-y border-line py-10 text-center text-ink-soft">
            No appointments yet. Book your first visit above.
          </p>
        ) : (
          <ul className="mt-4 border-t border-forest">
            {appointments.map((appointment) => (
              <li key={appointment.id} className="border-b border-line py-6">
                <div className="grid items-baseline gap-2 sm:grid-cols-[140px_1fr_auto] sm:gap-6">
                  <p className="display text-lg italic text-ink-soft">{appointment.date}</p>
                  <div>
                    <p className="display text-xl font-medium text-forest">
                      {appointment.doctorName}
                      <span className="ml-3 align-middle text-[11px] font-sans font-semibold uppercase tracking-[0.18em] text-clay">
                        {appointment.specialization}
                      </span>
                    </p>
                    <p className="mt-1 text-sm text-ink-soft">{appointment.reason}</p>
                  </div>
                  <StatusChip status={appointment.status} />
                </div>
                {/* Doctor notes, if any. Patients can only read them. */}
                {(notes[appointment.id] || []).map((note) => (
                  <blockquote
                    key={note.id}
                    className="mt-4 max-w-2xl border-l-2 border-clay pl-5 sm:ml-[164px]"
                  >
                    <p className="display text-[17px] italic leading-relaxed text-forest">
                      “{note.text}”
                    </p>
                    <cite className="mt-1 block text-xs not-italic text-ink-soft">
                      — {note.doctorName}, {note.date}
                    </cite>
                  </blockquote>
                ))}
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ---------- 04 medical reports ---------- */}
      <section className="mt-20">
        <SectionHead
          number="04"
          label="Medical reports"
          title="Your file, kept safe"
          aside="PDF, JPG or PNG · max 5 MB"
        />

        <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label className={labelClass}>Report title</label>
            <input className="field" placeholder="e.g. Blood Test — Full Panel" value={reportTitle}
              onChange={(e) => setReportTitle(e.target.value)} />
          </div>
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            className="text-sm text-ink-soft file:mr-4 file:border file:border-line file:bg-transparent file:px-4 file:py-2 file:text-[11px] file:font-semibold file:uppercase file:tracking-[0.16em] file:text-forest hover:file:border-forest"
            onChange={(e) => setReportFile(e.target.files[0])}
          />
          <button
            onClick={() => props.onUploadReport(reportTitle, reportFile)}
            className="flex shrink-0 items-center gap-2 bg-forest px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-paper transition hover:bg-clay"
          >
            <Upload size={14} /> Upload
          </button>
        </div>

        {reports.length === 0 ? (
          <p className="mt-8 border-y border-line py-10 text-center text-ink-soft">
            No reports uploaded yet.
          </p>
        ) : (
          <ul className="mt-8 border-t border-forest">
            {reports.map((report, index) => (
              <li
                key={report.id}
                className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-line py-5 sm:grid-cols-[56px_1fr_auto_auto]"
              >
                <span className="display hidden text-sm italic text-ink-soft sm:block">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <p className="display text-lg font-medium text-forest">{report.title}</p>
                  <p className="mt-0.5 text-xs text-ink-soft">
                    {report.fileName} · {report.size} · {report.uploadedOn}
                  </p>
                </div>
                <button
                  onClick={() => props.onDownloadReport(report)}
                  className="sweep flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest"
                >
                  <Download size={13} /> Download
                </button>
                <button
                  onClick={() => props.onDeleteReport(report)}
                  title="Delete report"
                  className="text-ink-soft transition hover:text-red-900"
                >
                  <Trash2 size={16} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}
