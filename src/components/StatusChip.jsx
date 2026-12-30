// A small coloured label that shows an appointment's status.
// REQUESTED = amber (waiting), ACCEPTED = teal (yes),
// REJECTED = red (no), COMPLETED = grey (finished).

const colours = {
  REQUESTED: 'bg-amber-100 text-amber-800 border-amber-200',
  ACCEPTED: 'bg-teal-soft text-teal-deep border-teal-200',
  REJECTED: 'bg-red-50 text-red-700 border-red-200',
  COMPLETED: 'bg-stone-100 text-stone-600 border-stone-200',
}

export default function StatusChip({ status }) {
  return (
    <span className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${colours[status] || colours.COMPLETED}`}>
      {status}
    </span>
  )
}
