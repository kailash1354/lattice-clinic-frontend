// The doctor's home after logging in, set like a daybook:
// name in big serif, the day's numbers, then three numbered
// lists. New requests wait at the top: Accept or Reject.
// Accepted visits: write a note first, only then
// "Mark completed" unlocks — the same rule the backend keeps.
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import StatusChip from '../components/StatusChip.jsx'
import SectionHead from '../components/SectionHead.jsx'

export default function DoctorPage({ user, appointments, notes, onChangeStatus, onAddNote }) {
  const [noteDrafts, setNoteDrafts] = useState({}) // appointment id -> typed note

  const waiting = appointments.filter((a) => a.status === 'REQUESTED')
  const accepted = appointments.filter((a) => a.status === 'ACCEPTED')
  const finished = appointments.filter((a) => a.status === 'COMPLETED' || a.status === 'REJECTED')

  const stats = [
    { value: waiting.length, label: 'Awaiting answer' },
    { value: accepted.length, label: 'Visits accepted' },
    { value: finished.length, label: 'Finished' },
  ]

  // One appointment as a ledger row: date, patient, reason, status.
  // Buttons (if any) sit underneath, notes read like quotations.
  function appointmentRow(appointment, buttons) {
    const myNotes = notes[appointment.id] || []
    return (
      <li key={appointment.id} className="border-b border-line py-6">
        <div className="grid items-baseline gap-2 sm:grid-cols-[140px_1fr_auto] sm:gap-6">
          <p className="display text-lg italic text-ink-soft">{appointment.date}</p>
          <div>
            <p className="display text-xl font-medium text-forest">{appointment.patientName}</p>
            <p className="mt-1 text-sm text-ink-soft">{appointment.reason}</p>
          </div>
          <StatusChip status={appointment.status} />
        </div>

        {myNotes.map((note) => (
          <blockquote key={note.id} className="mt-4 max-w-2xl border-l-2 border-clay pl-5 sm:ml-[164px]">
            <p className="display text-[17px] italic leading-relaxed text-forest">“{note.text}”</p>
            <cite className="mt-1 block text-xs not-italic text-ink-soft">
              — your note, {note.date}
            </cite>
          </blockquote>
        ))}

        {buttons && <div className="mt-5 sm:ml-[164px]">{buttons}</div>}
      </li>
    )
  }

  return (
    <main className="mx-auto max-w-7xl px-5 pb-20 pt-12 sm:px-10 sm:pt-16">
      {/* ---------- Name + the day's numbers ---------- */}
      <p className="rise eyebrow flex items-center gap-4 text-clay">
        {user.specialization || 'Doctor'} — your daybook
        <span className="h-px w-16 bg-clay/60" />
      </p>
      <h1 className="rise rise-1 display mt-5 text-5xl font-medium leading-[1.02] text-forest sm:text-6xl">
        {user.name.replace(/^Dr\.\s*/, '')}
        <span className="font-normal italic text-clay">, good day.</span>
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

      {/* ---------- 01 new requests ---------- */}
      <section className="mt-16">
        <SectionHead
          number="01"
          label="New requests"
          title="Waiting for your answer"
          aside={waiting.length + ' pending'}
        />
        {waiting.length === 0 ? (
          <p className="mt-8 border-y border-line py-10 text-center text-ink-soft">
            All caught up. No new requests.
          </p>
        ) : (
          <ul className="mt-4 border-t border-forest">
            {waiting.map((appointment) =>
              appointmentRow(appointment, (
                <div className="flex items-center gap-6">
                  <button
                    onClick={() => onChangeStatus(appointment, 'ACCEPTED')}
                    className="group flex items-center gap-2 bg-forest px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-paper transition hover:bg-clay"
                  >
                    Accept
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </button>
                  <button
                    onClick={() => onChangeStatus(appointment, 'REJECTED')}
                    className="sweep text-[11px] font-semibold uppercase tracking-[0.2em] text-red-900/80"
                  >
                    Decline
                  </button>
                </div>
              )),
            )}
          </ul>
        )}
      </section>

      {/* ---------- 02 accepted visits ---------- */}
      <section className="mt-20">
        <SectionHead
          number="02"
          label="Accepted visits"
          title="See them, note it, close it"
          aside={accepted.length + ' open'}
        />
        {accepted.length === 0 ? (
          <p className="mt-8 border-y border-line py-10 text-center text-ink-soft">
            No accepted visits right now.
          </p>
        ) : (
          <ul className="mt-4 border-t border-forest">
            {accepted.map((appointment) => {
              const hasNote = (notes[appointment.id] || []).length > 0
              return appointmentRow(appointment, (
                <div className="max-w-2xl">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                    <input
                      className="field flex-1"
                      placeholder="Write a note for this visit…"
                      value={noteDrafts[appointment.id] || ''}
                      onChange={(e) => setNoteDrafts({ ...noteDrafts, [appointment.id]: e.target.value })}
                    />
                    <button
                      onClick={() => {
                        onAddNote(appointment, noteDrafts[appointment.id] || '')
                        setNoteDrafts({ ...noteDrafts, [appointment.id]: '' })
                      }}
                      className="sweep shrink-0 pb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-forest"
                    >
                      Add note
                    </button>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-5">
                    <button
                      disabled={!hasNote}
                      onClick={() => onChangeStatus(appointment, 'COMPLETED')}
                      className="bg-clay px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-paper transition enabled:hover:bg-forest disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      Mark completed
                    </button>
                    {!hasNote && (
                      <p className="text-sm italic text-ink-soft">
                        Add a note first — a visit cannot be completed without one.
                      </p>
                    )}
                  </div>
                </div>
              ))
            })}
          </ul>
        )}
      </section>

      {/* ---------- 03 finished ---------- */}
      {finished.length > 0 && (
        <section className="mt-20">
          <SectionHead number="03" label="Finished" title="Closed entries" />
          <ul className="mt-4 border-t border-forest">
            {finished.map((a) => appointmentRow(a, null))}
          </ul>
        </section>
      )}
    </main>
  )
}
