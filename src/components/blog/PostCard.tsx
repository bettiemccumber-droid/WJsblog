import { Link } from 'react-router-dom'
import type { Post } from '../../content/types'
import { formatDate } from '../../lib/format'

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-mist-200 bg-white transition hover:-translate-y-0.5 hover:border-signal-500/35">
      <Link to={`/blog/${post.slug}`} className="block">
        <div className="relative aspect-[16/9] overflow-hidden bg-mist-100">
          <img
            src={post.coverImage.src}
            alt={post.coverImage.alt}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
          />
          {post.isPr ? (
            <span className="absolute left-3 top-3 rounded-md bg-ink-900/90 px-2.5 py-1 text-[11px] font-bold tracking-wide text-white backdrop-blur">
              PR
            </span>
          ) : null}
        </div>
      </Link>
      <div className="p-5">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal-600">
            {post.category}
          </p>
          {post.isPr ? (
            <span className="rounded-md border border-signal-500/30 bg-signal-500/10 px-2 py-0.5 text-[11px] font-bold text-signal-700">
              広告を含む
            </span>
          ) : null}
        </div>
        <Link to={`/blog/${post.slug}`} className="mt-2 block">
          <h3 className="font-display text-lg font-bold leading-snug text-ink-900 transition group-hover:text-signal-600">
            {post.title}
          </h3>
        </Link>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-700/75">
          {post.excerpt}
        </p>
        <div className="mt-4 flex items-center justify-between gap-3 text-xs font-medium text-ink-700/55">
          <span>{formatDate(post.dateISO)}</span>
          <span>{post.readingTimeMinutes} min read</span>
        </div>
      </div>
    </article>
  )
}
