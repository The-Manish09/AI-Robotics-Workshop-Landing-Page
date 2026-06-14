import { useState } from 'react'
import { workshop } from '../data/workshop'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-white px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 text-center">
          <h2 className="font-display text-3xl font-bold text-kidrove-navy sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-lg text-kidrove-navy/60">
            Got questions? We&apos;ve got answers.
          </p>
        </div>

        <div className="space-y-3">
          {workshop.faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-gray-50"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-bold text-kidrove-navy">
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-kidrove-sky/20 text-kidrove-sky transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  >
                    ▼
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-gray-100 px-6 pb-5 pt-2">
                    <p className="leading-relaxed text-kidrove-navy/70">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
