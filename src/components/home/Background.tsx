import Image from 'next/image'
import { Separator } from '@/components/ui/separator'
import { workExperience, education } from '@/data/experience'
import type { ExperienceEntry } from '@/types'

function ExperienceItem({ entry }: { entry: ExperienceEntry }) {
  return (
    <div className="flex gap-8 py-10">
      {/* Timeline dot + logo */}
      <div className="flex flex-col items-center flex-shrink-0">
        <div className="relative w-[72px] h-[72px] rounded-full bg-card border border-border overflow-hidden flex items-center justify-center">
          <Image
            src={entry.logoSrc}
            alt={`${entry.company} logo`}
            fill
            className="object-contain p-2"
            sizes="72px"
          />
        </div>
        {/* Connecting line rendered by parent */}
      </div>

      {/* Content */}
      <div className="flex-1 pb-2">
        <div className="flex flex-wrap items-baseline gap-2 mb-1">
          <h3 className="text-heading-lg font-medium text-foreground">{entry.company}</h3>
        </div>
        <p className="text-body-lg text-muted-foreground mb-1">{entry.role}</p>
        <p className="text-body-sm text-muted-foreground/60 mb-3">
          {entry.period} · {entry.location}
        </p>
        <p className="text-body-md text-muted-foreground/80 max-w-2xl leading-relaxed">
          {entry.description}
        </p>
      </div>
    </div>
  )
}

function ExperienceGroup({
  entries,
  title,
}: {
  entries: ExperienceEntry[]
  title: string
}) {
  return (
    <div>
      <div className="mb-4">
        <p className="text-label-lg uppercase tracking-[0.2em] text-muted-foreground mb-3">
          {title}
        </p>
      </div>

      {/* Timeline list with left border */}
      <div className="relative pl-4 border-l border-border">
        {entries.map((entry, i) => (
          <div key={`${entry.company}-${i}`}>
            <ExperienceItem entry={entry} />
            {i < entries.length - 1 && (
              <Separator className="ml-[-1rem]" />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export function Background() {
  return (
    <section id="background" className="py-24 md:py-32">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="mb-16">
          <p className="text-label-lg uppercase tracking-[0.2em] text-muted-foreground mb-3">
            About Me
          </p>
          <h2 className="text-display-xl font-medium text-foreground">
            Background
          </h2>
        </div>

        <div className="flex flex-col gap-16">
          <ExperienceGroup entries={workExperience} title="Work Experience" />
          <ExperienceGroup entries={education} title="Education" />
        </div>
      </div>
    </section>
  )
}
