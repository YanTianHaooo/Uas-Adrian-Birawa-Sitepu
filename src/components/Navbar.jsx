export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 bg-pitch-950 text-chalk border-b-2 border-flare">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-flare" />
          <h1 className="font-display text-2xl sm:text-3xl tracking-wide">
            SCORELINE
          </h1>
        </div>

        <nav className="hidden sm:flex items-center gap-8 font-body text-sm uppercase tracking-wider text-chalk/70">
          <a href="#top" className="hover:text-flare transition-colors">Beranda</a>
          <a href="#berita" className="hover:text-flare transition-colors">Berita</a>
          <a href="#footer" className="hover:text-flare transition-colors">Tentang</a>
        </nav>

        <span className="text-xs font-body px-3 py-1 rounded-full border border-chalk/30 text-chalk/60">
          Sport Desk
        </span>
      </div>
    </header>
  )
}
