import { notFound } from 'next/navigation'
import { Separator } from '@/components/ui/separator'
import { ProjectHero } from '@/components/project/ProjectHero'
import { ProjectGlance } from '@/components/project/ProjectGlance'
import { SubsystemCards } from '@/components/project/SubsystemCards'
import { ProjectImage } from '@/components/project/ProjectImage'
import { NextProject } from '@/components/project/NextProject'
import { projects, getProjectBySlug, getNextProject } from '@/data/projects'
import type { Metadata } from 'next'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return {}
  return {
    title: `${project.title.replace('WIP: ', '')} — Carlo Colizzi`,
    description: project.description,
  }
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()

  const next = getNextProject(slug)

  return (
    <>
      {/* Hero with card color gradient */}
      <ProjectHero project={project} />

      {/* At a Glance strip */}
      <ProjectGlance glance={project.glance} />

      {/* Problem */}
      <section className="py-16">
        <div className="container mx-auto px-6 max-w-3xl">
          <p className="text-label-lg uppercase tracking-[0.2em] text-muted-foreground mb-2">
            01
          </p>
          <h2 className="text-heading-xl font-medium text-foreground mb-6">
            The Problem
          </h2>
          {project.problem.map((para, i) => (
            <p key={i} className="text-body-lg text-muted-foreground/90 leading-relaxed mb-4">
              {para}
            </p>
          ))}
        </div>
      </section>

      <Separator />

      {/* Solution — two-column with image */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <p className="text-label-lg uppercase tracking-[0.2em] text-muted-foreground mb-2">
            02
          </p>
          <h2 className="text-heading-xl font-medium text-foreground mb-8">
            What I Built
          </h2>

          {project.solution.image ? (
            <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-10 items-start">
              <div>
                {project.solution.paragraphs.map((para, i) => (
                  <p key={i} className="text-body-lg text-muted-foreground/90 leading-relaxed mb-4">
                    {para}
                  </p>
                ))}
              </div>
              <div className="relative overflow-hidden rounded-lg border border-border bg-card">
                <div className="relative w-full" style={{ paddingBottom: '75%' }}>
                  <img
                    src={project.solution.image.src}
                    alt={project.solution.image.alt}
                    className="absolute inset-0 w-full h-full object-contain object-center p-4"
                  />
                </div>
                {project.solution.image.caption && (
                  <p className="px-4 py-3 text-body-sm text-muted-foreground border-t border-border">
                    {project.solution.image.caption}
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="max-w-3xl">
              {project.solution.paragraphs.map((para, i) => (
                <p key={i} className="text-body-lg text-muted-foreground/90 leading-relaxed mb-4">
                  {para}
                </p>
              ))}
            </div>
          )}
        </div>
      </section>

      <Separator />

      {/* Subsystem cards */}
      <SubsystemCards subsystems={project.subsystems} />

      <Separator />

      {/* Development process — optional */}
      {project.process && project.process.length > 0 && (
        <>
          <section className="py-16">
            <div className="container mx-auto px-6 max-w-3xl">
              <p className="text-label-lg uppercase tracking-[0.2em] text-muted-foreground mb-2">
                03
              </p>
              <h2 className="text-heading-xl font-medium text-foreground mb-8">
                Development Process
              </h2>
              <ul className="flex flex-col gap-4">
                {project.process.map((step, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="mt-1 flex-shrink-0 w-6 h-6 rounded-full border border-border flex items-center justify-center text-label-md text-muted-foreground">
                      {i + 1}
                    </span>
                    <p className="text-body-md text-muted-foreground/90 leading-relaxed">{step}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
          <Separator />
        </>
      )}

      {/* Key visual — optional full bleed */}
      {project.keyVisual && (
        <>
          <div className="py-8">
            <ProjectImage image={project.keyVisual} fullBleed />
          </div>
          <Separator />
        </>
      )}

      {/* Outcome */}
      <section className="py-16">
        <div className="container mx-auto px-6 max-w-3xl">
          <p className="text-label-lg uppercase tracking-[0.2em] text-muted-foreground mb-2">
            Outcome
          </p>
          <h2 className="text-heading-xl font-medium text-foreground mb-6">
            {project.status === 'wip' ? 'Current Status' : 'Results'}
          </h2>
          {project.outcome.map((para, i) => (
            <p key={i} className="text-body-lg text-muted-foreground/90 leading-relaxed mb-4">
              {para}
            </p>
          ))}
        </div>
      </section>

      {/* Next project teaser */}
      {next && <NextProject project={next} />}
    </>
  )
}
