import { Link } from 'react-router-dom'
import clsx from 'clsx'

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      className={clsx(
        'group inline-flex items-center gap-2.5 rounded-xl px-1.5 py-1 transition-colors hover:bg-white/60',
        className,
      )}
      aria-label="synapsewave — Home"
    >
      <span className="relative inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-ink-900 text-white">
        <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(232,106,23,0.55),transparent_60%)]" />
        <span className="relative font-display text-sm font-bold tracking-tight">
          S
        </span>
      </span>
      <span className="font-display text-lg font-bold tracking-tight text-ink-900">
        synapse<span className="text-signal-600">wave</span>
      </span>
    </Link>
  )
}
