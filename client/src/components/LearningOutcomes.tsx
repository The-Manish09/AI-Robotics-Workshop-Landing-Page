import { workshop } from '../data/workshop'

export default function LearningOutcomes() {
  return (
    <section
      id="outcomes"
      className="bg-gradient-to-b from-kidrove-sun/10 to-white px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl font-bold text-kidrove-navy sm:text-4xl">
            Learning Outcomes
          </h2>
          <p className="mt-3 text-lg text-kidrove-navy/60">
            Skills your child will gain by the end of the workshop
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {workshop.outcomes.map((outcome, index) => (
            <div
              key={outcome}
              className="flex gap-4 rounded-2xl border border-kidrove-green/20 bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-kidrove-green text-sm font-bold text-white">
                {index + 1}
              </span>
              <p className="text-kidrove-navy/80 leading-relaxed">{outcome}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
