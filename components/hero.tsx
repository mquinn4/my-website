import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Box } from 'lucide-react'

const badgeClass =
  'inline-flex w-fit items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground'

export function Hero() {
  return (
    <section id="home" className="scroll-mt-16">
      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-5xl flex-col justify-center px-6 py-20">
        <div className="mb-8 flex flex-wrap gap-3">
          <a
            href="https://github.com/mquinn4"
            target="_blank"
            rel="noopener noreferrer"
            className={badgeClass}
          >
            <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
            <svg
              viewBox="0 0 24 24"
              className="size-4 fill-current text-foreground"
              aria-hidden="true"
            >
              <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.6.2 2.9.1 3.2.8.8 1.3 1.9 1.3 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" />
            </svg>
            <span>
              <span className="font-medium text-foreground">Now on GitHub</span>
              <span className="hidden sm:inline"> &middot; see my projects</span>
            </span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a
            href="https://profile.hackthebox.com/profile/01a2204c-c977-7231-b6be-ac855ef3c92e"
            target="_blank"
            rel="noopener noreferrer"
            className={badgeClass}
          >
            <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
            <Box className="size-4 text-foreground" aria-hidden="true" />
            <span>
              <span className="font-medium text-foreground">Now on Hack The Box</span>
              <span className="hidden sm:inline"> &middot; view my profile</span>
            </span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
        <p className="text-sm font-medium uppercase tracking-widest text-primary">
          Cybersecurity &middot; Systems &middot; Networking
        </p>
        <h1 className="mt-4 text-balance font-serif text-5xl font-semibold leading-tight tracking-tight sm:text-6xl md:text-7xl">
          Mackenzie Quinn
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
          Cybersecurity undergraduate with a strong foundation in Windows and Linux environments,
          network diagnostics, cloud identity management, and hands-on security labs.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#experience" className={cn(buttonVariants({ size: 'lg' }), 'px-5')}>
            View my experience
          </a>
          <a
            href="#news"
            className={cn(buttonVariants({ size: 'lg', variant: 'outline' }), 'px-5')}
          >
            Latest news
          </a>
        </div>
      </div>
    </section>
  )
}
