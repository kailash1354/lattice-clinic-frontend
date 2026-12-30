// Login and Register on one page, split like an open book:
// a photograph on the left, the form on the right.
// A simple text toggle asks: are you a Patient or a Doctor?
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'

// Real photograph from Unsplash (free to use).
const sidePhoto =
  'https://images.unsplash.com/photo-1638202993928-7267aad84c31?w=1200&q=80&auto=format&fit=crop'

export default function LoginPage({ onLogin, onRegister, demoMode }) {
  const [mode, setMode] = useState('login') // 'login' or 'register'
  const [role, setRole] = useState('PATIENT') // 'PATIENT' or 'DOCTOR'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [specialization, setSpecialization] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function submit(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      if (mode === 'login') await onLogin({ email, password, role })
      else await onRegister({ name, email, password, role, specialization })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  // One labelled underline field, used for every question.
  function field(label, input) {
    return (
      <label className="block">
        <span className="eyebrow text-ink-soft">{label}</span>
        {input}
      </label>
    )
  }

  return (
    <main className="mx-auto max-w-7xl px-5 py-12 sm:px-10 sm:py-16">
      <div className="grid gap-12 lg:grid-cols-2">
        {/* Left page: photograph with a quiet caption. */}
        <figure className="rise hidden lg:block">
          <img
            src={sidePhoto}
            alt="A doctor holding a stethoscope"
            className="warm-photo aspect-[4/5] w-full object-cover"
          />
          <figcaption className="mt-3 flex items-baseline justify-between border-t border-line pt-2 text-xs text-ink-soft">
            <span>The tools are simple. The attention is not.</span>
            <span className="display italic">fig. 03</span>
          </figcaption>
        </figure>

        {/* Right page: the form itself. */}
        <form onSubmit={submit} className="rise rise-1 mx-auto w-full max-w-md lg:mx-0 lg:pt-4">
          <p className="eyebrow flex items-center gap-4 text-clay">
            {mode === 'login' ? 'Welcome back' : 'New patient, new doctor'}
            <span className="h-px w-12 bg-clay/60" />
          </p>
          <h1 className="display mt-5 text-5xl font-medium leading-[1.02] text-forest">
            {mode === 'login' ? (
              <>Good to see <span className="font-normal italic text-clay">you again.</span></>
            ) : (
              <>Join Lattice <span className="font-normal italic text-clay">Clinic.</span></>
            )}
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
            {demoMode
              ? 'Demo Mode is on — any email and password will work.'
              : 'Use the email you registered with.'}
          </p>

          {/* Patient / Doctor: two words, the chosen one underlined. */}
          <div className="mt-10 flex items-baseline gap-3">
            <span className="eyebrow text-ink-soft">I am a</span>
            {[
              { value: 'PATIENT', label: 'Patient' },
              { value: 'DOCTOR', label: 'Doctor' },
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setRole(option.value)}
                className={`display text-2xl transition ${
                  role === option.value
                    ? 'font-medium italic text-forest underline decoration-clay decoration-2 underline-offset-8'
                    : 'text-ink-soft/60 hover:text-forest'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div className="mt-10 space-y-7">
            {mode === 'register' &&
              field('Full name', (
                <input className="field" placeholder="e.g. Kailash Aghav" value={name}
                  onChange={(e) => setName(e.target.value)} required />
              ))}
            {field('Email address', (
              <input className="field" type="email" placeholder="you@example.com" value={email}
                onChange={(e) => setEmail(e.target.value)} required />
            ))}
            {field('Password', (
              <input className="field" type="password" placeholder="Your password" value={password}
                onChange={(e) => setPassword(e.target.value)} required />
            ))}
            {mode === 'register' && role === 'DOCTOR' &&
              field('Specialization', (
                <input className="field" placeholder="e.g. Cardiology" value={specialization}
                  onChange={(e) => setSpecialization(e.target.value)} required />
              ))}
          </div>

          {error && (
            <p className="mt-6 border-l-2 border-red-900/60 pl-4 text-sm text-red-900">{error}</p>
          )}

          <button
            disabled={busy}
            className="group mt-10 flex w-full items-center justify-between bg-forest px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-paper transition hover:bg-clay disabled:opacity-60"
          >
            {busy ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Create account'}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </button>

          <button
            type="button"
            onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
            className="sweep mt-6 text-sm font-medium text-forest"
          >
            {mode === 'login' ? 'New here? Create an account' : 'Already have an account? Log in'}
          </button>
        </form>
      </div>
    </main>
  )
}
