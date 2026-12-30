// The masthead at the very top of every page, like a newspaper:
// clinic name in serif on the left, quiet links on the right,
// and a thin double rule underneath.
export default function TopBar({ user, demoMode, onToggleDemo, onGoHome, onLoginClick, onLogout }) {
  return (
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-10">
        {/* The clinic name. Clicking it goes home. */}
        <button onClick={onGoHome} className="text-left">
          <span className="display whitespace-nowrap text-[22px] font-semibold leading-none text-forest sm:text-[26px]">
            Lattice <span className="font-normal italic text-clay">Clinic</span>
          </span>
          <span className="mt-1 hidden text-[10px] font-semibold uppercase tracking-[0.3em] text-ink-soft sm:block">
            Pune · Est. for careful care
          </span>
        </button>

        <div className="flex items-center gap-5 sm:gap-7">
          {/* Demo Mode switch: pretend data, clearly labelled. */}
          <button
            onClick={onToggleDemo}
            title="Demo Mode uses pretend data. Turn it off to talk to the real backend."
            className="group flex items-center gap-2 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft"
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${demoMode ? 'bg-clay' : 'bg-forest'}`}
            />
            <span className="sweep">Demo {demoMode ? 'on' : 'off'}</span>
          </button>

          {user ? (
            <>
              <span className="hidden text-sm text-ink-soft md:block">
                {user.name}
                <span className="text-ink-soft/60"> · {user.role === 'DOCTOR' ? 'Doctor' : 'Patient'}</span>
              </span>
              <button
                onClick={onLogout}
                className="sweep text-[11px] font-semibold uppercase tracking-[0.18em] text-forest"
              >
                Log out
              </button>
            </>
          ) : (
            <button
              onClick={onLoginClick}
              className="whitespace-nowrap bg-forest px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-paper transition hover:bg-clay sm:px-5"
            >
              Log in
            </button>
          )}
        </div>
      </div>
      {/* The double rule: one thick line, one thin line. */}
      <div className="border-b-[3px] border-forest" />
      <div className="mt-[3px] border-b border-line" />
    </header>
  )
}
