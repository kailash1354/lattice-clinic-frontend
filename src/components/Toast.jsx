// A small message that pops up at the bottom, then goes away.
// Like a sticky note that removes itself.
export default function Toast({ message }) {
  if (!message) return null
  return (
    <div className="rise fixed bottom-8 left-1/2 z-50 -translate-x-1/2 bg-forest px-6 py-3.5 text-sm text-paper shadow-[0_18px_40px_-16px_rgba(20,52,43,0.55)]">
      <span className="mr-2 text-clay">—</span>
      {message}
    </div>
  )
}
