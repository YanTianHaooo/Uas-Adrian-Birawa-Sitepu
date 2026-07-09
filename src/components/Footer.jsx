export default function Footer() {
  return (
    <footer id="footer" className="bg-pitch-950 text-chalk/70 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <h2 className="font-display text-2xl text-chalk tracking-wide">SCORELINE</h2>
          <p className="text-sm mt-2 font-body">
            Ringkasan berita olahraga terbaru, dirangkum untuk pembaca yang selalu
            ingin cepat tahu skornya.
          </p>
        </div>
        <div className="font-body text-sm">
          <h3 className="text-chalk font-semibold mb-2 uppercase tracking-wider">Sumber Data</h3>
          <p>Fake News API — Squirro Academy</p>
          <p className="break-all opacity-70">fakenews.squirro.com/news/sport</p>
        </div>
        <div className="font-body text-sm">
          <h3 className="text-chalk font-semibold mb-2 uppercase tracking-wider">Tugas</h3>
          <p>UAS Perancangan Web — TI2303</p>
          <p>ST Bhinneka · S1 Informatika</p>
        </div>
      </div>
      <div className="border-t border-chalk/10 py-4 text-center text-xs font-body">
        © {new Date().getFullYear()} Scoreline. Dibuat untuk keperluan tugas kuliah.
      </div>
    </footer>
  )
}
