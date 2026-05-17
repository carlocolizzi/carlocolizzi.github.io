import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { Project } from '@/types'

interface NextProjectProps {
  project: Project
}

export function NextProject({ project }: NextProjectProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block relative overflow-hidden"
      style={{ backgroundColor: project.cardColor, minHeight: '220px' }}
    >
      <div className="relative z-10 flex flex-col justify-center h-full min-h-[220px] container mx-auto px-6 py-12">
        <p className="text-label-lg uppercase tracking-[0.2em] text-white/50 mb-3">
          Next Project
        </p>
        <p className="text-label-lg uppercase tracking-widest text-white/40 mb-2">
          {project.year} · {project.category}
        </p>
        <div className="flex items-center gap-3">
          <h3 className="text-display-lg font-medium text-white">
            {project.title.replace('WIP: ', '')}
          </h3>
          <ArrowRight className="h-6 w-6 text-white/60 translate-x-0 group-hover:translate-x-2 transition-transform duration-300" />
        </div>
      </div>
    </Link>
  )
}
