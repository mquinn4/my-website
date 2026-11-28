import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function Hero() {
  return (
    <section id="home" className="scroll-mt-16">
      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-5xl flex-col justify-center px-6 py-20">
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
