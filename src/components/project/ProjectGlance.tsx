import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import type { ProjectGlance as ProjectGlanceType } from '@/types'

interface ProjectGlanceProps {
  glance: ProjectGlanceType
}

export function ProjectGlance({ glance }: ProjectGlanceProps) {
  return (
    <div className="border-y border-border bg-card">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
          {/* What */}
          <div className="py-8 md:pr-8">
            <p className="text-label-lg uppercase tracking-widest text-muted-foreground mb-3">
              What
            </p>
            <p className="text-body-md text-foreground/80 leading-relaxed">
              {glance.tagline}
            </p>
          </div>

          {/* Key Outcome */}
          <div className="py-8 md:px-8">
            <p className="text-label-lg uppercase tracking-widest text-muted-foreground mb-3">
              Key Outcome
            </p>
            <div className="text-display-lg font-medium text-foreground mb-1">
              {glance.outcome.value}
            </div>
            <p className="text-body-sm text-muted-foreground">
              {glance.outcome.label}
            </p>
          </div>

          {/* Stack */}
          <div className="py-8 md:pl-8">
            <p className="text-label-lg uppercase tracking-widest text-muted-foreground mb-3">
              Stack & Tools
            </p>
            <div className="flex flex-wrap gap-2">
              {glance.stack.map((tool) => (
                <Badge key={tool} variant="secondary" className="text-label-md">
                  {tool}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
