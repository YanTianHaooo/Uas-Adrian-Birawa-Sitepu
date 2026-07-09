import { useEffect, useMemo, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import SearchBar from './components/SearchBar.jsx'
import NewsCard from './components/NewsCard.jsx'

const PROXIED_URL = '/api/news/sport'
const DIRECT_URL = 'https://fakenews.squirro.com/news/sport'
const PUBLIC_CORS_PROXY = 'https://corsproxy.io/?url=' + encodeURIComponent(DIRECT_URL)

function extractList(data) {
  if (Array.isArray(data)) return data
  return data.news || data.items || data.results || data.articles || []
}

async function tryFetch(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Status ${res.status}`)
  return res.json()
}

function App() {
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    async function fetchNews() {
      setLoading(true)
      setError(null)

      const attempts = [PROXIED_URL, DIRECT_URL, PUBLIC_CORS_PROXY]
      for (const url of attempts) {
        try {
          const data = await tryFetch(url)
          setNews(extractList(data))
          setLoading(false)
          return
        } catch (err) {
          console.warn(`Gagal fetch dari ${url}`, err)
        }
      }

      setError(
        'Tidak bisa mengambil data dari API lewat cara manapun. Pastikan kamu ' +
        'menjalankan project ini dengan "npm run dev" (bukan hanya membuka file ' +
        'HTML-nya langsung), dan cek koneksi internet kamu.'
      )
      setLoading(false)
    }

    fetchNews()
  }, [])

  const filteredNews = useMemo(() => {
    if (!query.trim()) return news
    const q = query.toLowerCase()
    return news.filter((item) => {
      const haystack = [
        item.headline, item.title, item.abstract, item.body, item.author, item.section,
      ].filter(Boolean).join(' ').toLowerCase()
      return haystack.includes(q)
    })
  }, [query, news])

  return (
    <div id="top" className="min-h-screen flex flex-col bg-chalk">
      <Navbar />

      <section className="bg-pitch-950 text-chalk">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <p className="font-body text-flare uppercase tracking-[0.3em] text-xs mb-3">
            UAS Perancangan Web · Live Feed
          </p>
          <h2 className="font-display text-4xl sm:text-6xl leading-[1.05] max-w-2xl">
            Berita olahraga terkini,
            <br /> langsung dari lapangan.
          </h2>
          <p className="font-body text-chalk/60 mt-4 max-w-xl">
            Data diambil secara real-time dari Fake News API (section: sport).
            Gunakan kolom pencarian di bawah untuk menyaring berita.
          </p>
        </div>
      </section>

      <section id="berita" className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 -mt-8">
        <div className="bg-white rounded-2xl shadow-lg shadow-pitch-900/5 p-4 sm:p-5 mb-8">
          <SearchBar value={query} onChange={setQuery} resultCount={filteredNews.length} />
        </div>

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-56 rounded-2xl bg-pitch-900/5 animate-pulse" />
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="bg-flare/10 border-2 border-flare/30 text-flareDark rounded-2xl p-6 font-body text-center">
            <p className="font-semibold mb-1">Gagal memuat berita</p>
            <p className="text-sm">{error}</p>
          </div>
        )}

        {!loading && !error && filteredNews.length === 0 && (
          <div className="text-center py-16 font-body text-pitch-900/50">
            {news.length === 0
              ? 'Belum ada data berita yang berhasil dimuat.'
              : 'Tidak ada berita yang cocok dengan pencarian kamu.'}
          </div>
        )}

        {!loading && !error && filteredNews.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-16">
            {filteredNews.map((item, i) => (
              <NewsCard key={item.id ?? item.article_uri ?? i} item={item} index={i} />
            ))}
          </div>
        )}
      </section>

      <Footer />
    </div>
  )
}

export default App
