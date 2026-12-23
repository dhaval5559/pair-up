'use client'

import { useEffect, useRef, useState } from 'react'
import { Anchor, Bike, Cherry, Feather, Flame, Moon, Music, Rocket, RotateCcw, Snowflake, Sun, Trophy } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GameTile } from '@/components/game-tile'
import { cn } from '@/lib/utils'

const SYMBOLS: { icon: LucideIcon; label: string }[] = [
  { icon: Anchor, label: 'Anchor' },
  { icon: Bike, label: 'Bike' },
  { icon: Cherry, label: 'Cherry' },
  { icon: Feather, label: 'Feather' },
  { icon: Flame, label: 'Flame' },
  { icon: Moon, label: 'Moon' },
  { icon: Music, label: 'Music' },
  { icon: Rocket, label: 'Rocket' },
  { icon: Snowflake, label: 'Snowflake' },
  { icon: Sun, label: 'Sun' },
]

const LEVELS = {
  easy: { pairs: 6, cols: 'grid-cols-4' },
  normal: { pairs: 8, cols: 'grid-cols-4' },
  hard: { pairs: 10, cols: 'grid-cols-4 sm:grid-cols-5' },
} as const

type Level = keyof typeof LEVELS

type Tile = { id: number; symbol: number }

function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function buildDeck(pairs: number): Tile[] {
  const symbols = shuffle(SYMBOLS.map((_, i) => i)).slice(0, pairs)
  return shuffle([...symbols, ...symbols]).map((symbol, id) => ({ id, symbol }))
}

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function MemoryGame() {
  const [level, setLevel] = useState<Level>('normal')
  const [deck, setDeck] = useState<Tile[]>([])
  const [flipped, setFlipped] = useState<number[]>([])
  const [matched, setMatched] = useState<Set<number>>(new Set())
  const [moves, setMoves] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [started, setStarted] = useState(false)
  const [best, setBest] = useState<Partial<Record<Level, number>>>({})
  const lockRef = useRef(false)

  const pairs = LEVELS[level].pairs
  const won = deck.length > 0 && matched.size === deck.length

  function newGame(nextLevel: Level = level) {
    setLevel(nextLevel)
    setDeck(buildDeck(LEVELS[nextLevel].pairs))
    setFlipped([])
    setMatched(new Set())
    setMoves(0)
    setSeconds(0)
    setStarted(false)
    lockRef.current = false
  }

  useEffect(() => {
    setDeck(buildDeck(LEVELS.normal.pairs))
  }, [])

  useEffect(() => {
    if (!started || won) return
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(timer)
  }, [started, won])

  useEffect(() => {
    if (!won) return
    setBest((prev) => {
      const current = prev[level]
      return current === undefined || moves < current ? { ...prev, [level]: moves } : prev
    })
  }, [won, level, moves])

  function flip(index: number) {
    if (lockRef.current || flipped.includes(index) || matched.has(index)) return
    if (!started) setStarted(true)

    const next = [...flipped, index]
    setFlipped(next)
    if (next.length < 2) return

    setMoves((m) => m + 1)
    const [a, b] = next
    if (deck[a].symbol === deck[b].symbol) {
      setMatched((prev) => new Set([...prev, a, b]))
      setFlipped([])
    } else {
      lockRef.current = true
      setTimeout(() => {
        setFlipped([])
        lockRef.current = false
      }, 800)
    }
  }

  const foundPairs = matched.size / 2

  return (
    <section aria-labelledby="board-heading" className="flex flex-col gap-6">
      <h2 id="board-heading" className="sr-only">
        Game board
      </h2>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div role="radiogroup" aria-label="Difficulty" className="flex gap-2">
          {(Object.keys(LEVELS) as Level[]).map((key) => (
            <button
              key={key}
              type="button"
              role="radio"
              aria-checked={level === key}
              onClick={() => newGame(key)}
              className={cn(
                'rounded-full border-2 px-4 py-1.5 font-heading text-sm font-semibold capitalize transition-colors',
                level === key ? 'bg-foreground text-background' : 'bg-card hover:bg-secondary',
              )}
            >
              {key}
            </button>
          ))}
        </div>

        <dl className="flex gap-6 font-heading" aria-live="polite">
          <Stat label="Moves" value={moves} />
          <Stat label="Time" value={formatTime(seconds)} />
          <Stat label="Pairs" value={`${foundPairs}/${pairs}`} />
          <Stat label="Best" value={best[level] ?? '—'} />
        </dl>
      </div>

      <div className="relative">
        <div className={cn('mx-auto grid w-full max-w-xl gap-3 sm:gap-4', LEVELS[level].cols)}>
          {deck.map((tile, index) => (
            <GameTile
              key={`${level}-${tile.id}-${tile.symbol}`}
              index={index}
              icon={SYMBOLS[tile.symbol].icon}
              label={SYMBOLS[tile.symbol].label}
              faceUp={flipped.includes(index) || matched.has(index)}
              matched={matched.has(index)}
              disabled={won}
              onFlip={() => flip(index)}
            />
          ))}
        </div>

        {won && (
          <div
            role="status"
            className="absolute inset-0 flex items-center justify-center p-4 animate-in fade-in zoom-in-95 duration-300"
          >
            <div className="flex max-w-sm flex-col items-center gap-3 rounded-2xl border-2 bg-card p-8 text-center shadow-[0_6px_0_0_var(--border)]">
              <Trophy className="size-10 text-primary" aria-hidden="true" />
              <p className="font-heading text-3xl font-extrabold">All paired up!</p>
              <p className="leading-relaxed text-muted-foreground">
                {moves} moves in {formatTime(seconds)}
                {best[level] === moves ? ' — a new best.' : '.'}
              </p>
              <Button size="lg" onClick={() => newGame()} className="mt-2">
                Play again
              </Button>
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-center">
        <Button variant="outline" onClick={() => newGame()} className="border-2">
          <RotateCcw aria-hidden="true" />
          Restart
        </Button>
      </div>
    </section>
  )
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex flex-col">
      <dt className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{label}</dt>
      <dd className="text-2xl font-bold tabular-nums">{value}</dd>
    </div>
  )
}
