import Link from 'next/link'
import { Github, ExternalLink, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { Project } from '@/types'

interface ProjectHeroProps {
  project: Project
}

export function ProjectHero({ project }: ProjectHeroProps) {
  return (
    <section
      className="relative min-h-[60vh] flex flex-col justify-end pb-16"
      style={{
        background: `linear-gradient(to bottom, ${project.cardColor}60 0%, ${project.cardColor}20 40%, hsl(var(--background)) 100%)`,
      }}
    >
      <div className="container mx-auto px-6">
        {/* Back link */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-label-lg uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors mb-16"
        >
          <ArrowLeft className="h-4 w-4" />
          All Projects
        </Link>

        {/* Meta */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-label-lg uppercase tracking-widest text-muted-foreground">
            {project.year}
          </span>
          <span className="text-muted-foreground/30">·</span>
          <Badge variant="outline" className="text-label-md uppercase tracking-widest">
            {project.category}
          </Badge>
          {project.status === 'wip' && (
            <Badge variant="default" className="text-label-md uppercase tracking-widest">
              WIP
            </Badge>
          )}
        </div>

        <h1 className="text-display-xl font-medium text-foreground mb-4 max-w-3xl">
          {project.title.replace('WIP: ', '')}
        </h1>

        <p className="text-body-lg text-muted-foreground max-w-2xl mb-8">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-3">
          {project.githubUrl && (
            <Button variant="outline" size="sm" asChild>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="h-4 w-4" />
                View Code
              </a>
            </Button>
          )}
          {project.externalUrl && (
            <Button variant="outline" size="sm" asChild>
              <a href={project.externalUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4" />
                View Live
              </a>
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}
