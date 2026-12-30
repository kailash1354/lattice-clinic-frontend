// The heading that starts every section, magazine style:
// a number, a small capital label, a rule that stretches
// across the page, and the title in big serif underneath.
// Example:  01 ——— THE DOCTORS
//           Meet the people who will see you
export default function SectionHead({ number, label, title, aside }) {
  return (
    <div>
      <div className="flex items-center gap-4">
        <span className="display text-sm italic text-clay">{number}</span>
        <span className="eyebrow text-forest">{label}</span>
        <span className="h-px flex-1 bg-line" />
        {aside && <span className="text-xs text-ink-soft">{aside}</span>}
      </div>
      {title && (
        <h2 className="display mt-4 text-3xl font-medium leading-tight text-forest sm:text-4xl">
          {title}
        </h2>
      )}
    </div>
  )
}
