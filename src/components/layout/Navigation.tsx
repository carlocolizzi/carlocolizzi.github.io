'use client'

import Link from 'next/link'
import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
import { projects } from '@/data/projects'

export function Navigation() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-[88px] flex items-center border-b border-border bg-background/95 backdrop-blur-md">
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link
          href="/"
          className="text-heading-md font-medium text-foreground hover:text-primary transition-colors duration-200"
        >
          Carlo Colizzi
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { label: 'Projects', href: '/#projects' },
            { label: 'Background', href: '/#background' },
            { label: 'Contact', href: 'mailto:carlo.colizzi@lexroom.ai' },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative text-body-sm text-muted-foreground hover:text-foreground transition-colors duration-200 group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-[1px] bg-primary transition-all duration-250 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Mobile menu */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden text-muted-foreground hover:text-foreground">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Open menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full sm:max-w-sm bg-background border-border p-0">
            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
            <SheetDescription className="sr-only">Site navigation and project links</SheetDescription>
            <div className="flex flex-col h-full pt-20 pb-8 px-6">
              <nav className="flex flex-col gap-6 mb-10">
                {[
                  { label: 'Projects', href: '/#projects' },
                  { label: 'Background', href: '/#background' },
                  { label: 'Contact', href: 'mailto:carlo.colizzi@lexroom.ai' },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-display-lg font-medium text-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="border-t border-border pt-8">
                <p className="text-label-md uppercase tracking-widest text-muted-foreground mb-4">
                  Projects
                </p>
                <div className="flex flex-col gap-1">
                  {projects.map((project) => (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      className="flex items-center gap-3 py-2 text-body-sm text-muted-foreground hover:text-foreground transition-colors group"
                    >
                      <span
                        className="w-0.5 h-4 rounded-full opacity-80 group-hover:opacity-100 transition-opacity"
                        style={{ backgroundColor: project.cardColor }}
                      />
                      {project.title.replace('WIP: ', '')}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
