export default function NewsCard({ item, index }) {
  const title = item.headline || item.title || 'Tanpa judul'
  const summary = item.abstract || item.body?.replace(/<[^>]+>/g, '') || ''
  const author = item.author || 'Redaksi'
  const section = item.section || 'Sport'
  const date = item.date || item.created_at || null

  return (
    <article
      className="group bg-white rounded-2xl border-2 border-pitch-900/5 overflow-hidden
                 hover:border-flare/40 hover:shadow-xl hover:shadow-flare/5
                 transition-all duration-300 flex flex-col"
    >
      <div className="h-1.5 w-full bg-gradient-to-r from-flare to-flareDark" />
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between mb-1">
          <span className="font-display text-4xl text-pitch-900/10 leading-none">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="text-[10px] font-body uppercase tracking-wider bg-pitch-950/5 text-pitch-950/60 px-2 py-1 rounded-full">
            {section}
          </span>
        </div>
        <h3 className="font-display text-xl text-pitch-950 tracking-wide leading-snug mb-2 group-hover:text-flareDark transition-colors">
          {title}
        </h3>
        <p className="font-body text-sm text-pitch-900/70 line-clamp-3 flex-1">
          {summary}
        </p>
        <div className="mt-4 pt-3 border-t border-pitch-900/10 flex items-center justify-between text-xs font-body text-pitch-900/50">
          <span className="uppercase tracking-wide">{author}</span>
          {date && <span>{new Date(date).toLocaleDateString('id-ID')}</span>}
        </div>
        {item.article_uri && (
          <a
            href={item.article_uri}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-xs font-body font-semibold text-flareDark hover:underline"
          >
            Baca selengkapnya →
          </a>
        )}
      </div>
    </article>
  )
}
