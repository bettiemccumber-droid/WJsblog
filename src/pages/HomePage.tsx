import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { products } from '../content/products'
import { PostCard } from '../components/blog/PostCard'
import { useMergedPosts } from '../hooks/useMergedPosts'

const heroBg = '/hero.png'

const topics = [
  {
    title: 'Product reviews',
    text: 'Hardware and everyday tools tested for real work.',
    to: '/blog?category=Product%20Reviews',
  },
  {
    title: 'Platform picks',
    text: 'Clear comparisons so you choose with fewer regrets.',
    to: '/blog?category=Platform%20Picks',
  },
  {
    title: 'Workflows',
    text: 'Simple systems that cut busywork and keep focus.',
    to: '/blog?category=Workflows',
  },
  {
    title: 'AI tools',
    text: 'Use AI to think better — not to generate noise.',
    to: '/blog?category=AI%20Tools',
  },
]

export function HomePage() {
  const { posts } = useMergedPosts()
  const latest = posts.slice(0, 3)
  const featuredProducts = products.slice(0, 3)

  return (
    <div>
      <section className="relative min-h-[78vh] overflow-hidden bg-ink-950 sm:min-h-[86vh]">
        <img
          src={heroBg}
          alt=""
          className="absolute inset-0 h-full w-full object-cover animate-slow-zoom"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />
        <div className="absolute inset-0 bg-hero-veil" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(232,106,23,0.2),transparent_40%)]" />

        <div className="container-wj relative flex min-h-[78vh] flex-col justify-end pb-14 pt-24 sm:min-h-[86vh] sm:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="max-w-3xl"
          >
            <p className="font-display text-6xl font-extrabold leading-[0.95] tracking-tight text-white sm:text-7xl md:text-8xl">
              synapse
              <span className="text-signal-500">wave</span>
            </p>
            <h1 className="mt-6 max-w-xl font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Tools worth your time
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-mist-100/85 sm:text-lg">
              Practical reviews of products, platforms, and workflows — written
              to help you decide faster and work with less friction.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/blog" className="btn-primary">
                Explore the blog <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/products" className="btn-secondary">
                Product picks
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="container-wj py-14 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-kicker">Focus areas</p>
          <h2 className="section-title mt-3">What you’ll find here</h2>
          <p className="mt-3 max-w-2xl text-base text-ink-700/80">
            Reviews that focus on trade-offs, platform picks you can trust, and
            workflows that reduce busywork.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-0 border-y border-mist-200 md:grid-cols-2">
          {topics.map((topic, index) => (
            <motion.div
              key={topic.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <Link
                to={topic.to}
                className={[
                  'group flex h-full items-start justify-between gap-4 px-1 py-7 transition hover:bg-white/55 sm:px-4',
                  index % 2 === 0 ? 'md:border-r md:border-mist-200' : '',
                  index < 2 ? 'border-b border-mist-200' : '',
                ].join(' ')}
              >
                <div>
                  <p className="font-display text-xl font-bold text-ink-900 group-hover:text-signal-600">
                    {topic.title}
                  </p>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-700/75">
                    {topic.text}
                  </p>
                </div>
                <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-ink-700/35 transition group-hover:text-signal-600" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container-wj pb-14 sm:pb-16">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="section-kicker">Reading list</p>
            <h2 className="section-title mt-3">Latest posts</h2>
          </div>
          <Link
            to="/blog"
            className="hidden text-sm font-semibold text-signal-700 hover:text-signal-600 sm:inline-flex"
          >
            View all
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latest.map((p, index) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <PostCard post={p} />
            </motion.div>
          ))}
        </div>
        <div className="mt-6 sm:hidden">
          <Link to="/blog" className="text-sm font-semibold text-signal-700">
            View all posts
          </Link>
        </div>
      </section>

      <section className="border-y border-mist-200 bg-white/45 py-14 sm:py-16">
        <div className="container-wj">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="section-kicker">Curated</p>
              <h2 className="section-title mt-3">Product recommendations</h2>
            </div>
            <Link
              to="/products"
              className="hidden text-sm font-semibold text-signal-700 hover:text-signal-600 sm:inline-flex"
            >
              Browse products
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {featuredProducts.map((p, index) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <Link
                  to={`/products/${p.slug}`}
                  className="group block overflow-hidden rounded-2xl border border-mist-200 bg-white transition hover:-translate-y-0.5 hover:border-signal-500/35"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-mist-100">
                    <img
                      src={p.image.src}
                      alt={p.image.alt}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-display text-lg font-bold text-ink-900 group-hover:text-signal-600">
                      {p.name}
                    </p>
                    <p className="mt-1 text-sm text-ink-700/75">{p.tagline}</p>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-ink-700/55">
                      {p.priceHint} · {p.rating.toFixed(1)} / 5
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="mt-6 sm:hidden">
            <Link
              to="/products"
              className="text-sm font-semibold text-signal-700"
            >
              Browse products
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
