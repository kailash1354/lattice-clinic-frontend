// Login and Register in one simple card.
// A toggle at the top asks: are you a Patient or a Doctor?
// Doctors also type their specialization.
import { useState } from 'react'
import { Stethoscope, UserRound } from 'lucide-react'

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

  const inputClass =
    'w-full rounded-2xl border border-teal-deep/20 bg-white px-4 py-3 text-sm outline-none focus:border-teal-deep'

  return (
    <main className="dot-pattern mx-auto flex max-w-6xl justify-center px-4 py-14 sm:px-6">
      <form onSubmit={submit} className="w-full max-w-md rounded-[2rem] border border-teal-deep/10 bg-white p-8 shadow-sm">
        <h1 className="font-serif text-3xl font-semibold">{mode === 'login' ? 'Welcome back' : 'Join Lattice Clinic'}</h1>
        <p className="mt-1 text-sm text-ink-soft">
          {demoMode ? 'Demo Mode: any email and password will work.' : 'Use the email you registered with.'}
        </p>

        {/* Patient / Doctor toggle */}
        <div className="mt-6 grid grid-cols-2 gap-2 rounded-full bg-teal-soft p-1.5">
          {[
            { value: 'PATIENT', label: 'Patient', icon: UserRound },
            { value: 'DOCTOR', label: 'Doctor', icon: Stethoscope },
          ].map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setRole(option.value)}
              className={`flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold transition ${
                role === option.value ? 'bg-teal-deep text-white shadow' : 'text-teal-deep'
              }`}
            >
              <option.icon size={16} /> {option.label}
            </button>
          ))}
        </div>

        <div className="mt-6 space-y-3">
          {mode === 'register' && (
            <input className={inputClass} placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} required />
          )}
          <input className={inputClass} type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input className={inputClass} type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          {mode === 'register' && role === 'DOCTOR' && (
            <input className={inputClass} placeholder="Specialization (e.g. Cardiology)" value={specialization} onChange={(e) => setSpecialization(e.target.value)} required />
          )}
        </div>

        {error && <p className="mt-4 rounded-2xl bg-red-50 px-4 py-2.5 text-sm text-red-700">{error}</p>}

        <button disabled={busy} className="mt-6 w-full rounded-full bg-teal-deep py-3 text-sm font-semibold text-white hover:bg-teal-deep/90 disabled:opacity-60">
          {busy ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Create account'}
        </button>

        <button
          type="button"
          onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
          className="mt-4 w-full text-center text-sm font-medium text-teal-deep underline-offset-4 hover:underline"
        >
          {mode === 'login' ? 'New here? Create an account' : 'Already have an account? Log in'}
        </button>
      </form>
    </main>
  )
}
