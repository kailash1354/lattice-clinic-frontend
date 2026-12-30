// One card for one doctor: photo circle, name, speciality,
// experience, fee, next free slot, and a Book button.
import { CalendarClock, IndianRupee } from 'lucide-react'

export default function DoctorCard({ doctor, onBook }) {
  return (
    <article className="lift rounded-3xl border border-teal-deep/10 bg-white p-6 shadow-sm">
      <div className="flex items-start gap-4">
        {/* Circle with the doctor's initials — no fake photos needed. */}
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl font-serif text-lg font-semibold text-white"
          style={{ background: doctor.color || '#0e4f45' }}
        >
          {doctor.initials || doctor.name.replace('Dr. ', '').slice(0, 2).toUpperCase()}
        </div>
        <div className="min-w-0">
          <h3 className="font-serif text-lg font-semibold leading-snug">{doctor.name}</h3>
          <p className="text-sm font-medium text-teal-deep">{doctor.specialization}</p>
          <p className="mt-0.5 text-xs text-ink-soft">{doctor.experience} experience</p>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-dashed border-teal-deep/15 pt-4 text-sm">
        <span className="flex items-center gap-1 text-ink-soft">
          <CalendarClock size={15} /> {doctor.nextSlot || 'Slots open'}
        </span>
        <span className="flex items-center font-semibold">
          <IndianRupee size={14} /> {doctor.fee || '—'}
        </span>
      </div>

      <button
        onClick={() => onBook(doctor)}
        className="mt-4 w-full rounded-full bg-teal-deep py-2.5 text-sm font-semibold text-white transition hover:bg-teal-deep/90"
      >
        Book appointment
      </button>
    </article>
  )
}
