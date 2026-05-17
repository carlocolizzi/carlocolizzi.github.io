'use client'

import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { CaseStudyCard } from './CaseStudyCard'
import { projects } from '@/data/projects'
import type { ProjectCategory } from '@/types'

type FilterId = 'all' | ProjectCategory

const filters: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'robotics', label: 'Robotics' },
  { id: 'business', label: 'Business' },
  { id: 'software', label: 'Software' },
  { id: 'defi', label: 'DeFi' },
  { id: 'aerospace', label: 'Aerospace' },
]

export function CaseStudyReel() {
  const [active, setActive] = useState<FilterId>('all')

  const filtered = projects.filter(
    (p) => active === 'all' || p.categories.includes(active as ProjectCategory)
  )

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="mb-16">
          <p className="text-label-lg uppercase tracking-[0.2em] text-muted-foreground mb-3">
            Featured Work
          </p>
          <h2 className="text-display-xl font-medium text-foreground">
            Projects
          </h2>
        </div>

        {/* Filter bar */}
        <div className="flex flex-wrap gap-2 mb-12">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActive(f.id)}
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full"
            >
              <Badge
                variant={active === f.id ? 'default' : 'outline'}
                className="cursor-pointer text-label-lg uppercase tracking-widest py-1 px-3 transition-all duration-200 hover:border-foreground/30"
              >
                {f.label}
              </Badge>
            </button>
          ))}
        </div>

        {/* Cards — sticky scroll on desktop */}
        <div className="flex flex-col gap-0">
          {filtered.map((project, i) => (
            <div
              key={project.slug}
              className="mb-4 md:mb-0"
            >
              <CaseStudyCard project={project} index={i} />
            </div>
          ))}
          {/* Spacer at the bottom so last card can scroll away on desktop */}
          <div className="hidden md:block h-[80vh]" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
