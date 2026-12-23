import { MemoryGame } from '@/components/memory-game'
import { HowToPlay } from '@/components/how-to-play'
import { siteDescription, siteName, siteUrl } from '@/lib/site'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: siteName,
  url: siteUrl,
  description: siteDescription,
  applicationCategory: 'GameApplication',
  genre: 'Memory game',
  operatingSystem: 'Any',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}

export default function Page() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col gap-10 px-4 py-8 md:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <header className="flex flex-col gap-3">
        <p className="font-heading text-sm font-semibold uppercase tracking-widest text-primary">
          A tiny memory game
        </p>
        <h1 className="font-heading text-5xl font-extrabold leading-none tracking-tight text-balance md:text-7xl">
          Pair Up.
        </h1>
        <p className="max-w-xl leading-relaxed text-muted-foreground text-pretty">
          Flip two tiles at a time and find every matching pair. Fewer moves, faster time — that&apos;s the whole game.
        </p>
      </header>

      <MemoryGame />
      <HowToPlay />

      <footer className="border-t border-border/15 pt-6 text-sm text-muted-foreground">
        Made for a quick break. No sign-up, no ads.
      </footer>
    </main>
  )
}
