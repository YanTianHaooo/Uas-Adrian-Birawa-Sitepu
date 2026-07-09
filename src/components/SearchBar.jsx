export default function SearchBar({ value, onChange, resultCount }) {
  return (
    <div className="w-full">
      <div className="relative">
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-pitch-900/40"
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M21 21l-4.35-4.35M17 10a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Cari berita, misalnya: timnas, liga, final..."
          className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-pitch-900/10 bg-white
                     font-body text-pitch-950 placeholder:text-pitch-900/40
                     focus:outline-none focus:border-flare focus:ring-2 focus:ring-flare/20
                     transition-all"
        />
      </div>
      {value && (
        <p className="mt-2 text-xs font-body text-pitch-900/60">
          {resultCount} berita ditemukan untuk "{value}"
        </p>
      )}
    </div>
  )
}
