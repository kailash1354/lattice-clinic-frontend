// The bar at the very top of every page:
// clinic name on the left, Demo Mode switch and buttons on the right.
import { HeartPulse, FlaskConical } from 'lucide-react'

export default function TopBar({ user, demoMode, onToggleDemo, onGoHome, onLoginClick, onLogout }) {
  return (
    <header className="sticky top-0 z-40 border-b border-teal-deep/10 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button onClick={onGoHome} className="flex items-center gap-2.5 text-left">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-deep text-white">
            <HeartPulse size={19} />
          </span>
          <span className="font-serif text-xl font-semibold tracking-tight">
            Lattice <span className="text-amber-warm">Clinic</span>
          </span>
        </button>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Demo Mode switch: pretend data, clearly labelled. */}
          <button
            onClick={onToggleDemo}
            title="Demo Mode uses pretend data. Turn it off to talk to the real backend."
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
              demoMode
                ? 'border-amber-warm/50 bg-amber-100 text-amber-900'
                : 'border-teal-deep/20 bg-white text-ink-soft'
            }`}
          >
            <FlaskConical size={14} />
            Demo {demoMode ? 'ON' : 'OFF'}
          </button>

          {user ? (
            <>
              <span className="hidden text-sm text-ink-soft sm:block">
                {user.name} · {user.role === 'DOCTOR' ? 'Doctor' : 'Patient'}
              </span>
              <button onClick={onLogout} className="rounded-full border border-teal-deep/25 px-4 py-1.5 text-sm font-semibold hover:bg-teal-soft">
                Log out
              </button>
            </>
          ) : (
            <button onClick={onLoginClick} className="rounded-full bg-teal-deep px-5 py-2 text-sm font-semibold text-white hover:bg-teal-deep/90">
              Log in
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
