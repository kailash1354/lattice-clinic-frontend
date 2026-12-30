// One row for one doctor, like a name in a printed directory:
// portrait, name in serif, speciality, next free slot, fee,
// and a quiet "Book" link. Rows are split by hairlines,
// not boxes, so the list reads like a magazine page.
import { ArrowUpRight } from 'lucide-react'

export default function DoctorCard({ doctor, number, onBook }) {
  return (
    <article className="group grid grid-cols-[64px_1fr_auto] items-center gap-4 border-b border-line py-5 sm:grid-cols-[56px_88px_1fr_auto_auto] sm:gap-6 sm:py-6">
      {/* The row number, like a contents page. Hidden on phones. */}
      <span className="display hidden text-sm italic text-ink-soft sm:block">
        {String(number).padStart(2, '0')}
      </span>

      {/* Portrait. If there is no photo, show big serif initials. */}
      {doctor.photo ? (
        <img
          src={doctor.photo}
          alt={'Portrait of ' + doctor.name}
          loading="lazy"
          className="warm-photo h-16 w-16 object-cover grayscale-[25%] transition duration-500 group-hover:grayscale-0 sm:h-[88px] sm:w-[88px]"
        />
      ) : (
        <div className="display flex h-16 w-16 items-center justify-center bg-forest-soft text-xl italic text-forest sm:h-[88px] sm:w-[88px]">
          {doctor.initials || doctor.name.replace('Dr. ', '').slice(0, 2).toUpperCase()}
        </div>
      )}

      {/* Name and speciality. */}
      <div className="min-w-0">
        <h3 className="display text-xl font-medium leading-tight text-forest sm:text-2xl">
          {doctor.name}
        </h3>
        <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-clay">
          {doctor.specialization}
        </p>
        <p className="mt-1.5 text-sm text-ink-soft">
          {doctor.experience} of practice
          <span className="mx-2 text-line">|</span>
          Next slot {doctor.nextSlot || 'open'}
        </p>
      </div>

      {/* Fee, set like a price in a ledger. Hidden on small phones
          so the row never feels crowded. */}
      <div className="hidden text-right md:block">
        <p className="display text-xl text-forest">₹{doctor.fee || '—'}</p>
        <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
          per visit
        </p>
      </div>

      {/* Book link with a sweeping underline. */}
      <button
        onClick={() => onBook(doctor)}
        className="sweep flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-forest"
      >
        Book
        <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </button>
    </article>
  )
}
