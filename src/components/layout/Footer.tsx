import Link from 'next/link'
import { Github, Linkedin } from 'lucide-react'
import { Separator } from '@/components/ui/separator'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          <div>
            <Link href="/" className="text-heading-md font-medium text-foreground hover:text-primary transition-colors">
              Carlo Colizzi
            </Link>
            <p className="mt-2 text-body-sm text-muted-foreground max-w-[200px]">
              Bridging engineering and business strategy.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {[
              { label: 'Projects', href: '/#projects' },
              { label: 'Background', href: '/#background' },
              { label: 'Contact', href: 'mailto:carlo.colizzi@lexroom.ai' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-body-sm text-muted-foreground hover:text-foreground transition-colors w-fit"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-start gap-4">
            <a
              href="https://github.com/carlocolizzi"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com/in/carlocolizzi"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>

        <Separator className="mb-6" />

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <p className="text-label-md text-muted-foreground">
            © {year} Carlo Colizzi
          </p>
          <p className="text-label-md text-muted-foreground">
            Built with Next.js
          </p>
        </div>
      </div>
    </footer>
  )
}
