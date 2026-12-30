// A small message that pops up at the bottom, then goes away.
// Like a sticky note that removes itself.
import { CheckCircle2 } from 'lucide-react'

export default function Toast({ message }) {
  if (!message) return null
  return (
    <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-white shadow-xl">
      <CheckCircle2 size={17} className="text-emerald-300" />
      {message}
    </div>
  )
}
