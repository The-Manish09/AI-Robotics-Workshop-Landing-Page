import RegistrationForm from './RegistrationForm'

export default function EnrollSection() {
  return (
    <section id="enroll" className="bg-kidrove-navy px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="text-white">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Ready to Enroll?
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/70">
              Secure your child&apos;s spot in the AI & Robotics Summer
              Workshop. Fill in the form and our team will reach out with
              payment and onboarding details.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                'Limited seats — enroll early',
                'No prior coding experience needed',
                'Certificate on completion',
                'Live instructor-led sessions',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-kidrove-sky text-xs font-bold">
                    ✓
                  </span>
                  <span className="text-white/80">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <h3 className="mb-6 font-display text-xl font-bold text-kidrove-navy">
              Registration Form
            </h3>
            <RegistrationForm />
          </div>
        </div>
      </div>
    </section>
  )
}
