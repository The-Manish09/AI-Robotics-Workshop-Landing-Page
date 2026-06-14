export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-kidrove-sky text-sm font-bold text-white">
            K
          </span>
          <span className="font-display font-bold text-kidrove-navy">
            Kidrove
          </span>
        </div>
        <p className="text-sm text-kidrove-navy/50">
          © {new Date().getFullYear()} Kidrove. Workshops, Camps & Courses for
          Children.
        </p>
        <a
          href="https://www.kidrove.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-kidrove-sky transition hover:text-kidrove-coral"
        >
          www.kidrove.com
        </a>
      </div>
    </footer>
  )
}
