// The first page everyone sees, laid out like a magazine cover:
// a huge serif headline beside a real photograph, then the
// doctor directory, then three numbered promises.
import { useState } from 'react'
import { ArrowDown, Search } from 'lucide-react'
import DoctorCard from '../components/DoctorCard.jsx'
import SectionHead from '../components/SectionHead.jsx'

const specialities = ['All', 'Cardiology', 'Dermatology', 'Pediatrics', 'Orthopedics', 'General Medicine']

// Real photographs from Unsplash (free to use).
const heroPhoto =
  'https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=1400&q=80&auto=format&fit=crop'
const handsPhoto =
  'https://images.unsplash.com/photo-1584515933487-779824d29309?w=1200&q=80&auto=format&fit=crop'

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
      {/* ---------- The cover: headline left, photograph right ---------- */}
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-10 sm:pt-20">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="rise eyebrow flex items-center gap-4 text-clay">
              Lattice Clinic — Pune
              <span className="h-px w-16 bg-clay/60" />
            </p>
            <h1 className="rise rise-1 display mt-6 text-[52px] font-medium leading-[0.98] text-forest sm:text-[84px] lg:text-[96px]">
              Care,
              <br />
              thoughtfully
              <br />
              <span className="font-normal italic text-clay">arranged.</span>
            </h1>
            <p className="rise rise-2 mt-8 max-w-md text-[17px] leading-relaxed text-ink-soft">
              Find a doctor by speciality, request an appointment in a
              minute, and keep your medical reports in one safe place.
              No queues, no guesswork — just a calm page and a clear answer.
            </p>

            {/* Search: one underline, like writing in a ledger. */}
            <div className="rise rise-3 mt-10 flex max-w-md items-center gap-3 border-b-2 border-forest pb-2">
              <Search size={18} className="shrink-0 text-forest" />
              <input
                value={searchWord}
                onChange={(e) => setSearchWord(e.target.value)}
                placeholder="Search a speciality — try “Cardio”"
                className="w-full bg-transparent text-[15px] outline-none placeholder:text-ink-soft/70"
              />
            </div>

            {/* Speciality names as quiet text links, not pills. */}
            <div className="rise rise-4 mt-5 flex flex-wrap gap-x-6 gap-y-2">
              {specialities.map((name) => (
                <button
                  key={name}
                  onClick={() => setPicked(name)}
                  className={`text-[11px] font-semibold uppercase tracking-[0.18em] transition ${
                    picked === name ? 'text-clay underline underline-offset-4' : 'sweep text-ink-soft hover:text-forest'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          {/* The photograph, with a caption underneath like a magazine. */}
          <figure className="rise rise-2 lg:col-span-5">
            <img
              src={heroPhoto}
              alt="A doctor talking through scan results with a patient"
              className="warm-photo aspect-[4/5] w-full object-cover sm:aspect-[5/6]"
            />
            <figcaption className="mt-3 flex items-baseline justify-between border-t border-line pt-2 text-xs text-ink-soft">
              <span>A consultation, unhurried.</span>
              <span className="display italic">fig. 01</span>
            </figcaption>
          </figure>
        </div>

        <a
          href="#doctors"
          className="mt-14 hidden items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-soft hover:text-forest sm:inline-flex"
        >
          The directory <ArrowDown size={13} />
        </a>
      </section>

      {/* ---------- 01 · The doctor directory ---------- */}
      <section id="doctors" className="mx-auto max-w-7xl scroll-mt-28 px-5 pb-20 sm:px-10">
        <SectionHead
          number="01"
          label="The doctors"
          title="Meet the people who will see you"
          aside={visibleDoctors.length + ' listed'}
        />

        {demoMode && (
          <p className="mt-5 max-w-xl border-l-2 border-clay pl-4 text-sm leading-relaxed text-ink-soft">
            <span className="font-semibold text-clay">Demo Mode is on.</span>{' '}
            These doctors are pretend examples with stand-in portraits,
            so you can try booking without a real server.
          </p>
        )}

        {visibleDoctors.length === 0 ? (
          <div className="mt-12 border-y border-line py-16 text-center">
            <p className="display text-2xl italic text-forest">No doctor matches that search.</p>
            <p className="mt-2 text-sm text-ink-soft">Try a shorter word, like “card” or “skin”.</p>
          </div>
        ) : (
          <div className="mt-4 border-t border-forest">
            {visibleDoctors.map((doctor, index) => (
              <DoctorCard key={doctor.id} doctor={doctor} number={index + 1} onBook={onBook} />
            ))}
          </div>
        )}
      </section>

      {/* ---------- 02 · Three promises, numbered like chapters ---------- */}
      <section className="bg-paper-deep/60">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-10 sm:py-20">
          <SectionHead number="02" label="How it works" title="Three promises we keep" />

          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <figure className="lg:col-span-4">
              <img
                src={handsPhoto}
                alt="A doctor holding a patient's hands"
                loading="lazy"
                className="warm-photo aspect-[4/3] w-full object-cover lg:aspect-[3/4]"
              />
              <figcaption className="mt-3 flex items-baseline justify-between border-t border-line pt-2 text-xs text-ink-soft">
                <span>Care begins with listening.</span>
                <span className="display italic">fig. 02</span>
              </figcaption>
            </figure>

            <div className="lg:col-span-8">
              {[
                {
                  number: '01',
                  title: 'Private by design',
                  text: 'A doctor can see your health profile only after accepting your appointment. Before that, your details stay yours alone. No exceptions, no fine print.',
                },
                {
                  number: '02',
                  title: 'Simple booking',
                  text: 'Pick a doctor, a date and a reason. The doctor accepts or declines, and you get an email either way — so you are never left wondering.',
                },
                {
                  number: '03',
                  title: 'Reports in one place',
                  text: 'Upload PDF, JPG or PNG reports up to 5 MB. Download or delete them anytime. Your history travels with you, not with a paper file.',
                },
              ].map((item) => (
                <div
                  key={item.number}
                  className="grid gap-2 border-t border-line py-7 first:border-t-0 first:pt-0 sm:grid-cols-[72px_1fr_1.4fr] sm:gap-6"
                >
                  <span className="display text-3xl italic text-clay">{item.number}</span>
                  <h3 className="display text-2xl font-medium text-forest">{item.title}</h3>
                  <p className="max-w-md text-[15px] leading-relaxed text-ink-soft">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
