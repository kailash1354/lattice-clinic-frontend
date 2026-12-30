// The first page everyone sees: a warm welcome, a search box
// for doctor specialities, and cards for every doctor.
import { useState } from 'react'
import { Search, ShieldCheck, CalendarCheck2, FileHeart } from 'lucide-react'
import DoctorCard from '../components/DoctorCard.jsx'

const specialities = ['All', 'Cardiology', 'Dermatology', 'Pediatrics', 'Orthopedics', 'General Medicine']

export default function HomePage({ doctors, demoMode, onBook }) {
  const [searchWord, setSearchWord] = useState('')
  const [picked, setPicked] = useState('All')

  // Keep only doctors whose speciality matches the search + chip.
  const visibleDoctors = doctors.filter((doctor) => {
    const matchesSearch = doctor.specialization.toLowerCase().includes(searchWord.toLowerCase())
    const matchesChip = picked === 'All' || doctor.specialization === picked
    return matchesSearch && matchesChip
  })

  return (
    <main>
      {/* ---------- Welcome band ---------- */}
      <section className="dot-pattern border-b border-teal-deep/10">
        <div className="mx-auto max-w-6xl px-4 pb-14 pt-14 sm:px-6 sm:pt-20">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-warm">Lattice Clinic · Pune</p>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl font-semibold leading-[1.08] sm:text-6xl">
            Care, thoughtfully arranged.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg">
            Find a doctor by speciality, request an appointment in a minute,
            and keep your medical reports in one safe place.
          </p>

          {/* Search box */}
          <div className="mt-8 flex max-w-xl items-center gap-2 rounded-full border border-teal-deep/15 bg-white p-2 shadow-sm">
            <Search size={19} className="ml-3 shrink-0 text-ink-soft" />
            <input
              value={searchWord}
              onChange={(e) => setSearchWord(e.target.value)}
              placeholder="Search a speciality — try “Cardio”"
              className="w-full bg-transparent text-sm outline-none placeholder:text-ink-soft/70"
            />
          </div>

          {/* Speciality chips */}
          <div className="mt-4 flex flex-wrap gap-2">
            {specialities.map((name) => (
              <button
                key={name}
                onClick={() => setPicked(name)}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                  picked === name
                    ? 'border-teal-deep bg-teal-deep text-white'
                    : 'border-teal-deep/20 bg-white hover:bg-teal-soft'
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Doctor cards ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex items-end justify-between">
          <h2 className="font-serif text-2xl font-semibold sm:text-3xl">Our doctors</h2>
          <p className="text-sm text-ink-soft">{visibleDoctors.length} found</p>
        </div>

        {demoMode && (
          <p className="mt-3 rounded-2xl border border-amber-warm/40 bg-amber-50 px-4 py-2.5 text-sm text-amber-900">
            Demo Mode is ON — these doctors are pretend examples, not real people.
          </p>
        )}

        {visibleDoctors.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-teal-deep/25 bg-white px-6 py-14 text-center">
            <p className="font-serif text-xl">No doctor matches that search.</p>
            <p className="mt-1 text-sm text-ink-soft">Try a shorter word, like “card” or “skin”.</p>
          </div>
        ) : (
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} onBook={onBook} />
            ))}
          </div>
        )}
      </section>

      {/* ---------- Three promises ---------- */}
      <section className="border-t border-teal-deep/10 bg-cream/60">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3 sm:px-6">
          {[
            { icon: ShieldCheck, title: 'Private by design', text: 'A doctor can see your profile only after accepting your appointment. No exceptions.' },
            { icon: CalendarCheck2, title: 'Simple booking', text: 'Pick a doctor, a date and a reason. The doctor accepts or declines — you get an email either way.' },
            { icon: FileHeart, title: 'Reports in one place', text: 'Upload PDF, JPG or PNG reports up to 5 MB, and download or delete them anytime.' },
          ].map((item) => (
            <div key={item.title}>
              <item.icon size={26} className="text-teal-deep" />
              <h3 className="mt-3 font-serif text-lg font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-soft">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
