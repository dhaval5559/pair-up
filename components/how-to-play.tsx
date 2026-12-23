const rules = [
  { title: 'Flip', body: 'Tap or click any tile to reveal its symbol.' },
  { title: 'Match', body: 'Flip a second tile. Same symbol? It stays face up.' },
  { title: 'Clear', body: 'Find every pair in as few moves as you can.' },
]

export function HowToPlay() {
  return (
    <section aria-labelledby="how-to-play" className="flex flex-col gap-4">
      <h2 id="how-to-play" className="font-heading text-2xl font-bold">
        How to play
      </h2>
      <ol className="grid gap-4 md:grid-cols-3">
        {rules.map((rule, i) => (
          <li key={rule.title} className="flex flex-col gap-1 rounded-xl border-2 bg-card p-5">
            <span className="font-heading text-lg font-bold">
              {i + 1}. {rule.title}
            </span>
            <span className="leading-relaxed text-muted-foreground">{rule.body}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
