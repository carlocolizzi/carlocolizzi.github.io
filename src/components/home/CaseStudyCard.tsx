import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import type { Project } from '@/types'

interface CaseStudyCardProps {
  project: Project
  index: number
}

export function CaseStudyCard({ project, index }: CaseStudyCardProps) {
  const zIndex = 10 + index

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="case-study-card group relative block overflow-hidden rounded-2xl"
      style={{
        backgroundColor: project.cardColor,
        position: 'sticky',
        top: `${88 + index * 20}px`,
        zIndex,
      }}
    >
      {/* Inner layout: left content, right image */}
      <div className="relative flex min-h-[420px] md:min-h-[480px]">
        {/* Left: text content */}
        <div className="relative z-10 flex flex-col justify-between p-8 md:p-10 w-full md:w-[55%]">
          {/* Meta row */}
          <div className="flex items-center gap-3 mb-6">
            <span className="text-label-lg uppercase tracking-widest text-white/50">
              {project.year}
            </span>
            <span className="text-white/20">·</span>
            <Badge
              variant="outline"
              className="text-label-md uppercase tracking-widest border-white/20 text-white/60 bg-transparent"
            >
              {project.status === 'wip' ? 'WIP' : project.category}
            </Badge>
          </div>

          <div className="flex-1">
            <h2 className="text-heading-xl font-medium text-white mb-6 leading-tight">
              {project.title.replace('WIP: ', '')}
            </h2>

            {/* Divider */}
            <div className="h-[1px] bg-white/15 mb-6" />

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-4">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <div className="text-heading-xl font-medium text-white group-hover:text-primary transition-colors duration-300">
                    {metric.value}
                  </div>
                  <div className="text-label-md text-white/55 mt-1 leading-relaxed">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Arrow */}
          <div className="mt-8 flex items-center gap-2 text-white/40 group-hover:text-white/80 transition-colors duration-300">
            <span className="text-label-lg uppercase tracking-widest">View Project</span>
            <ArrowRight className="h-4 w-4 translate-x-0 group-hover:translate-x-1 transition-transform duration-300" />
          </div>
        </div>

        {/* Right: image with gradient fade from left */}
        <div className="hidden md:block absolute inset-y-0 right-0 w-[50%]">
          {/* Gradient overlay fading image into card color */}
          <div
            className="absolute inset-y-0 left-0 w-24 z-10"
            style={{
              background: `linear-gradient(to right, ${project.cardColor}, transparent)`,
            }}
          />
          <div className="relative h-full w-full">
            <Image
              src={project.coverImage.src}
              alt={project.coverImage.alt}
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 0px, 50vw"
            />
          </div>
        </div>
      </div>
    </Link>
  )
}
