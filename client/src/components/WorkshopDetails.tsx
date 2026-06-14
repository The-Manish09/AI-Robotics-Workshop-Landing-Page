import { workshop } from '../data/workshop'

const detailItems = [
  {
    icon: '👶',
    label: 'Age Group',
    value: workshop.details.ageGroup,
    color: 'bg-kidrove-coral/10 text-kidrove-coral',
  },
  {
    icon: '⏱️',
    label: 'Duration',
    value: workshop.details.duration,
    color: 'bg-kidrove-sky/10 text-kidrove-sky',
  },
  {
    icon: '💻',
    label: 'Mode',
    value: workshop.details.mode,
    color: 'bg-kidrove-green/10 text-kidrove-green',
  },
  {
    icon: '💰',
    label: 'Fee',
    value: workshop.details.fee,
    color: 'bg-kidrove-sun/30 text-kidrove-navy',
  },
  {
    icon: '📅',
    label: 'Start Date',
    value: workshop.details.startDate,
    color: 'bg-kidrove-purple/10 text-kidrove-purple',
  },
]

export default function WorkshopDetails() {
  return (
    <section id="details" className="bg-white px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl font-bold text-kidrove-navy sm:text-4xl">
            Workshop Details
          </h2>
          <p className="mt-3 text-lg text-kidrove-navy/60">
            Everything you need to know before enrolling
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {detailItems.map((item) => (
            <div
              key={item.label}
              className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div
                className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${item.color}`}
              >
                {item.icon}
              </div>
              <p className="text-sm font-semibold uppercase tracking-wide text-kidrove-navy/50">
                {item.label}
              </p>
              <p className="mt-1 text-xl font-bold text-kidrove-navy">
                {item.value}
              </p>
            </div>
          ))}

          <div className="rounded-2xl bg-gradient-to-br from-kidrove-purple to-kidrove-sky p-6 text-white shadow-md sm:col-span-2 lg:col-span-1">
            <p className="text-sm font-semibold uppercase tracking-wide text-white/70">
              Why Kidrove?
            </p>
            <p className="mt-2 text-lg font-bold leading-snug">
              Trusted by 5,000+ parents for quality kids&apos; programs across
              workshops, camps & courses.
            </p>
            <div className="mt-4 flex gap-2">
              {['⭐', '🎓', '🏆'].map((emoji) => (
                <span
                  key={emoji}
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20 text-lg"
                >
                  {emoji}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
