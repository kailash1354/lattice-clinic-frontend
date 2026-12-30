// The doctor's home after logging in.
// New requests wait at the top: Accept or Reject.
// Accepted visits: write a note first, only then "Mark completed"
// unlocks — the same rule the backend enforces.
import { useState } from 'react'
import { Check, X, NotebookPen, BadgeCheck } from 'lucide-react'
import StatusChip from '../components/StatusChip.jsx'

const cardClass = 'rounded-3xl border border-teal-deep/10 bg-white p-6 shadow-sm'

export default function DoctorPage({ user, appointments, notes, onChangeStatus, onAddNote }) {
  const [noteDrafts, setNoteDrafts] = useState({}) // appointment id -> typed note

  const waiting = appointments.filter((a) => a.status === 'REQUESTED')
  const accepted = appointments.filter((a) => a.status === 'ACCEPTED')
  const finished = appointments.filter((a) => a.status === 'COMPLETED' || a.status === 'REJECTED')

  function appointmentRow(appointment, buttons) {
    const myNotes = notes[appointment.id] || []
    return (
      <li key={appointment.id} className="rounded-2xl border border-teal-deep/10 px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-semibold">{appointment.patientName}</p>
            <p className="text-sm text-ink-soft">{appointment.date} — {appointment.reason}</p>
          </div>
          <StatusChip status={appointment.status} />
        </div>
        {myNotes.map((note) => (
          <p key={note.id} className="mt-3 rounded-2xl bg-teal-soft/70 px-4 py-3 text-sm">
            <span className="font-semibold">Your note:</span> {note.text}
          </p>
        ))}
        {buttons}
      </li>
    )
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-serif text-3xl font-semibold sm:text-4xl">{user.name}</h1>
      <p className="mt-1 text-sm text-ink-soft">
        {user.specialization || 'Doctor'} · {waiting.length} request{waiting.length === 1 ? '' : 's'} waiting for your answer
      </p>

      {/* ---------- New requests ---------- */}
      <section className={`${cardClass} mt-8`}>
        <h2 className="font-serif text-xl font-semibold">New requests</h2>
        {waiting.length === 0 ? (
          <p className="mt-4 text-sm text-ink-soft">All caught up. No new requests.</p>
        ) : (
          <ul className="mt-5 space-y-3">
            {waiting.map((appointment) =>
              appointmentRow(appointment, (
                <div className="mt-4 flex gap-2">
                  <button onClick={() => onChangeStatus(appointment, 'ACCEPTED')}
                    className="flex items-center gap-1.5 rounded-full bg-teal-deep px-5 py-2 text-sm font-semibold text-white hover:bg-teal-deep/90">
                    <Check size={16} /> Accept
                  </button>
                  <button onClick={() => onChangeStatus(appointment, 'REJECTED')}
                    className="flex items-center gap-1.5 rounded-full border border-red-200 px-5 py-2 text-sm font-semibold text-red-700 hover:bg-red-50">
                    <X size={16} /> Reject
                  </button>
                </div>
              )),
            )}
          </ul>
        )}
      </section>

      {/* ---------- Accepted visits ---------- */}
      <section className={`${cardClass} mt-6`}>
        <h2 className="font-serif text-xl font-semibold">Accepted visits</h2>
        {accepted.length === 0 ? (
          <p className="mt-4 text-sm text-ink-soft">No accepted visits right now.</p>
        ) : (
          <ul className="mt-5 space-y-3">
            {accepted.map((appointment) => {
              const hasNote = (notes[appointment.id] || []).length > 0
              return appointmentRow(appointment, (
                <div className="mt-4">
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      className="w-full rounded-2xl border border-teal-deep/20 px-4 py-2.5 text-sm outline-none focus:border-teal-deep"
                      placeholder="Write a note for this visit…"
                      value={noteDrafts[appointment.id] || ''}
                      onChange={(e) => setNoteDrafts({ ...noteDrafts, [appointment.id]: e.target.value })}
                    />
                    <button
                      onClick={() => {
                        onAddNote(appointment, noteDrafts[appointment.id] || '')
                        setNoteDrafts({ ...noteDrafts, [appointment.id]: '' })
                      }}
                      className="flex shrink-0 items-center gap-1.5 rounded-full border border-teal-deep/30 px-5 py-2.5 text-sm font-semibold text-teal-deep hover:bg-teal-soft"
                    >
                      <NotebookPen size={16} /> Add note
                    </button>
                  </div>
                  <button
                    disabled={!hasNote}
                    onClick={() => onChangeStatus(appointment, 'COMPLETED')}
                    className="mt-3 flex items-center gap-1.5 rounded-full bg-amber-warm px-5 py-2.5 text-sm font-semibold text-white enabled:hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <BadgeCheck size={16} /> Mark completed
                  </button>
                  {!hasNote && (
                    <p className="mt-1.5 text-xs text-ink-soft">Add a note first — a visit cannot be completed without one.</p>
                  )}
                </div>
              ))
            })}
          </ul>
        )}
      </section>

      {/* ---------- Finished ---------- */}
      {finished.length > 0 && (
        <section className={`${cardClass} mt-6`}>
          <h2 className="font-serif text-xl font-semibold">Finished</h2>
          <ul className="mt-5 space-y-3">{finished.map((a) => appointmentRow(a, null))}</ul>
        </section>
      )}
    </main>
  )
}
