import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import * as LucideIcons from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { SubsystemCard } from '@/types'

interface SubsystemCardsProps {
  subsystems: SubsystemCard[]
}

function getIcon(name: string): LucideIcon {
  const icons = LucideIcons as unknown as Record<string, LucideIcon>
  return icons[name] ?? icons['Box']
}

export function SubsystemCards({ subsystems }: SubsystemCardsProps) {
  return (
    <div className="py-16">
      <div className="container mx-auto px-6">
        <p className="text-label-lg uppercase tracking-[0.2em] text-muted-foreground mb-2">
          How It Works
        </p>
        <h2 className="text-heading-xl font-medium text-foreground mb-8">
          Key Subsystems
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {subsystems.map((sub) => {
            const Icon = getIcon(sub.icon)
            return (
              <Card key={sub.name} className="border-border bg-card">
                <CardHeader className="pb-3">
                  <Icon className="h-5 w-5 text-primary mb-3" />
                  <CardTitle className="text-label-lg uppercase tracking-widest text-foreground/80 font-medium">
                    {sub.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-body-sm text-muted-foreground leading-relaxed">
                    {sub.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
