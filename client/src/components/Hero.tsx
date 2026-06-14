import { workshop } from '../data/workshop'

interface HeroProps {
  onEnrollClick: () => void
}

export default function Hero({ onEnrollClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-kidrove-sky/10 via-white to-kidrove-sun/20 px-4 py-16 sm:px-6 sm:py-24">
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-kidrove-coral/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-kidrove-green/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <span className="mb-4 inline-block rounded-full bg-kidrove-sun/40 px-4 py-1.5 text-sm font-bold text-kidrove-navy">
            Summer 2026 · Limited Seats
          </span>
          <h1 className="font-display text-4xl font-bold leading-tight text-kidrove-navy sm:text-5xl lg:text-6xl">
            {workshop.title}
          </h1>
          <p className="mt-2 text-lg font-semibold text-kidrove-purple">
            {workshop.tagline}
          </p>
          <p className="mt-6 text-lg leading-relaxed text-kidrove-navy/70">
            {workshop.description}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <button
              onClick={onEnrollClick}
              className="w-full rounded-full bg-kidrove-coral px-8 py-4 text-lg font-bold text-white shadow-lg transition hover:bg-kidrove-coral/90 hover:shadow-xl sm:w-auto"
            >
              Enroll Now
            </button>
            <a
              href="#details"
              className="w-full rounded-full border-2 border-kidrove-navy/20 px-8 py-4 text-center text-lg font-bold text-kidrove-navy transition hover:border-kidrove-sky hover:text-kidrove-sky sm:w-auto"
            >
              Learn More
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="rounded-3xl bg-gradient-to-br from-kidrove-purple to-kidrove-sky p-1 shadow-2xl">
            <div className="rounded-[22px] bg-white p-8">
              <div className="mb-6 flex items-center justify-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-kidrove-sky/10 text-5xl">
                  🤖
                </div>
              </div>
              <div className="space-y-4">
                {[
                  { icon: '👶', label: 'Age', value: workshop.details.ageGroup },
                  { icon: '📅', label: 'Starts', value: workshop.details.startDate },
                  { icon: '💻', label: 'Mode', value: workshop.details.mode },
                  { icon: '💰', label: 'Fee', value: workshop.details.fee },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-4 rounded-xl bg-gray-50 px-4 py-3"
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-kidrove-navy/50">
                        {item.label}
                      </p>
                      <p className="font-bold text-kidrove-navy">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
