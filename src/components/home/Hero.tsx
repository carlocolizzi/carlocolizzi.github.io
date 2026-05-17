'use client'

import { Badge } from '@/components/ui/badge'
import { useTypingEffect } from '@/hooks/useTypingEffect'

const phrases = [
  'Robotics Engineer.',
  'Business Analyst.',
  'Software Developer.',
  'DeFi Developer.',
]

const tags = ['Robotics Engineer', 'Business Analyst', 'Software Developer']

export function Hero() {
  const displayed = useTypingEffect(phrases)

  return (
    <section className="relative min-h-[calc(100vh-88px)] flex flex-col justify-center">
      {/* Ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(232,162,60,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="container mx-auto px-6 py-24">
        <div className="max-w-5xl">
          <h1 className="text-display-2xl font-medium text-foreground mb-6">
            <span>{displayed}</span>
            <span className="animate-blink text-primary">|</span>
          </h1>

          <p className="text-display-lg text-muted-foreground font-normal max-w-3xl mb-10">
            bridging engineering and business strategy to build innovative solutions that drive impact
          </p>

          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-label-lg uppercase tracking-widest py-1 px-3">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground opacity-40">
        <div className="w-[1px] h-8 bg-muted-foreground" />
        <span className="text-label-md uppercase tracking-widest">Scroll</span>
      </div>
    </section>
  )
}
