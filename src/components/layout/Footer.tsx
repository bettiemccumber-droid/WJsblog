import { Link } from 'react-router-dom'
import { SocialWidget } from '../widgets/SocialWidget'

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-ink-800 bg-ink-950 text-mist-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_280px_at_15%_0%,rgba(232,106,23,0.22),transparent_60%)]" />
      <div className="container-wj relative grid gap-8 py-12 md:grid-cols-[1.2fr_.8fr] md:items-start">
        <div>
          <p className="font-display text-2xl font-bold tracking-tight text-white">
            synapse<span className="text-signal-500">wave</span>
          </p>
          <p className="mt-3 max-w-prose text-sm leading-relaxed text-mist-200/90">
            Practical writing on products, platforms, and workflows — fewer
            buzzwords, clearer trade-offs.
          </p>
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
            <Link to="/blog" className="text-white hover:text-signal-500">
              Blog
            </Link>
            <Link to="/products" className="text-white hover:text-signal-500">
              Products
            </Link>
            <Link to="/about" className="text-white hover:text-signal-500">
              About
            </Link>
            <Link to="/contact" className="text-white hover:text-signal-500">
              Contact
            </Link>
          </div>
          <p className="mt-5 text-xs text-mist-200/70">
            Phone:{' '}
            <a
              href="tel:13958990266"
              className="font-semibold text-mist-100 hover:text-signal-500"
            >
              13958990266
            </a>
          </p>
          <p className="mt-2 max-w-prose text-xs text-mist-200/55">
            Disclosure: As an Amazon Associate, we may earn from qualifying
            purchases.
          </p>
          <p className="mt-5 text-xs text-mist-200/45">
            © {new Date().getFullYear()} synapsewave. All rights reserved.
          </p>
        </div>
        <div className="md:justify-self-end">
          <SocialWidget />
        </div>
      </div>
    </footer>
  )
}
