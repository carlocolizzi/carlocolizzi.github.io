export type ProjectCategory =
  | 'robotics'
  | 'computer-vision'
  | 'autonomous-vehicles'
  | 'business'
  | 'software'
  | 'defi'
  | 'aerospace'
  | 'ai'

export type ProjectStatus = 'wip' | 'complete'

export interface ProjectMetric {
  value: string
  label: string
}

export interface ProjectImage {
  src: string
  alt: string
  caption?: string
}

export interface ProjectGlance {
  tagline: string
  outcome: { value: string; label: string }
  stack: string[]
}

export interface SubsystemCard {
  icon: string
  name: string
  description: string
}

export interface Project {
  slug: string
  year: string
  category: string
  categories: ProjectCategory[]
  title: string
  status: ProjectStatus
  cardColor: string
  coverImage: ProjectImage
  metrics: [ProjectMetric] | [ProjectMetric, ProjectMetric]
  description: string
  githubUrl?: string
  externalUrl?: string
  // Page content
  glance: ProjectGlance
  problem: string[]
  solution: { paragraphs: string[]; image?: ProjectImage }
  subsystems: SubsystemCard[]
  process?: string[]
  keyVisual?: ProjectImage
  outcome: string[]
  nextProjectSlug: string
}

export interface ExperienceEntry {
  company: string
  role: string
  period: string
  location: string
  logoSrc: string
  description: string
  type: 'work' | 'education'
}
