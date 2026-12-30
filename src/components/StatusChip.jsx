// A small outlined label that shows an appointment's status.
// REQUESTED = clay (waiting), ACCEPTED = forest (yes),
// REJECTED = muted red (no), COMPLETED = grey (finished).

const colours = {
  REQUESTED: 'border-clay/60 text-clay',
  ACCEPTED: 'border-forest/60 text-forest',
  REJECTED: 'border-red-900/40 text-red-900/80',
  COMPLETED: 'border-ink-soft/50 text-ink-soft',
}

const dots = {
  REQUESTED: 'bg-clay',
  ACCEPTED: 'bg-forest',
  REJECTED: 'bg-red-900/70',
  COMPLETED: 'bg-ink-soft',
}

export default function StatusChip({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-[3px] text-[10px] font-semibold uppercase tracking-[0.14em] ${colours[status] || colours.COMPLETED}`}
    >
      <span className={`h-1 w-1 rounded-full ${dots[status] || dots.COMPLETED}`} />
      {status}
    </span>
  )
}
