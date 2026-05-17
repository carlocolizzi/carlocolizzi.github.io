import Image from 'next/image'
import type { ProjectImage as ProjectImageType } from '@/types'

interface ProjectImageProps {
  image: ProjectImageType
  fullBleed?: boolean
}

export function ProjectImage({ image, fullBleed = false }: ProjectImageProps) {
  if (fullBleed) {
    return (
      <div className="relative w-full overflow-hidden" style={{ maxHeight: '600px', height: '55vw', minHeight: '280px' }}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        {image.caption && (
          <div className="absolute bottom-0 left-0 right-0 px-6 py-3 bg-gradient-to-t from-background/80 to-transparent">
            <p className="text-body-sm text-muted-foreground">{image.caption}</p>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="container mx-auto px-6">
      <div className="relative overflow-hidden rounded-lg border border-border bg-card">
        <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-contain object-center p-4"
            sizes="(max-width: 768px) 100vw, 80vw"
          />
        </div>
        {image.caption && (
          <p className="px-6 py-3 text-body-sm text-muted-foreground border-t border-border">
            {image.caption}
          </p>
        )}
      </div>
    </div>
  )
}
