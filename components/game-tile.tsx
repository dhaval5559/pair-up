import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

type GameTileProps = {
  icon: LucideIcon
  label: string
  index: number
  faceUp: boolean
  matched: boolean
  disabled: boolean
  onFlip: () => void
}

export function GameTile({ icon: Icon, label, index, faceUp, matched, disabled, onFlip }: GameTileProps) {
  return (
    <button
      type="button"
      onClick={onFlip}
      disabled={disabled || faceUp}
      aria-label={faceUp ? `Tile ${index + 1}: ${label}${matched ? ', matched' : ''}` : `Tile ${index + 1}: hidden`}
      className="perspective aspect-square w-full rounded-xl focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-default"
    >
      <span
        className={cn(
          'preserve-3d relative block size-full transition-transform duration-500 ease-out motion-reduce:transition-none',
          faceUp && 'rotate-y-180',
        )}
      >
        <span
          aria-hidden="true"
          className="backface-hidden absolute inset-0 flex items-center justify-center rounded-xl border-2 bg-primary shadow-[0_4px_0_0_var(--border)] transition-transform hover:-translate-y-0.5"
        >
          <span className="size-1/3 rounded-full border-2 border-primary-foreground/40" />
        </span>
        <span
          aria-hidden="true"
          className={cn(
            'backface-hidden rotate-y-180 absolute inset-0 flex items-center justify-center rounded-xl border-2 shadow-[0_4px_0_0_var(--border)]',
            matched ? 'bg-accent' : 'bg-card',
          )}
        >
          <Icon className="size-1/2 text-foreground" strokeWidth={2} />
        </span>
      </span>
    </button>
  )
}
