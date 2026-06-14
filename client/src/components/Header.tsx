interface HeaderProps {
  onEnrollClick: () => void
}

export default function Header({ onEnrollClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/20 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a href="#" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-kidrove-sky text-lg font-bold text-white">
            K
          </span>
          <span className="font-display text-xl font-bold text-kidrove-navy">
            Kidrove
          </span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          <a
            href="#details"
            className="text-sm font-semibold text-kidrove-navy/70 transition hover:text-kidrove-coral"
          >
            Details
          </a>
          <a
            href="#outcomes"
            className="text-sm font-semibold text-kidrove-navy/70 transition hover:text-kidrove-coral"
          >
            Outcomes
          </a>
          <a
            href="#faq"
            className="text-sm font-semibold text-kidrove-navy/70 transition hover:text-kidrove-coral"
          >
            FAQ
          </a>
        </nav>
        <button
          onClick={onEnrollClick}
          className="rounded-full bg-kidrove-coral px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-kidrove-coral/90 hover:shadow-lg"
        >
          Enroll Now
        </button>
      </div>
    </header>
  )
}
