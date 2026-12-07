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
        </div>
      </Link>
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal-600">
          {post.category}
        </p>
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
