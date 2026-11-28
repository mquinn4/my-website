import { SectionHeading } from '@/components/section-heading'
import { newsPosts } from '@/lib/news'

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
})

export function LatestNews() {
  return (
    <section id="news" aria-labelledby="news-title" className="scroll-mt-16 border-t">
      <div className="mx-auto max-w-5xl px-6 py-24">
        <SectionHeading eyebrow="03 — Latest News" title="Latest news" id="news-title" />

        <ul className="grid gap-6 md:grid-cols-3">
          {newsPosts.map((post) => (
            <li key={post.title}>
              <article className="flex h-full flex-col rounded-xl border bg-card p-6 transition-shadow hover:shadow-sm">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="rounded-full bg-accent px-2.5 py-1 font-medium text-accent-foreground">
                    {post.category}
                  </span>
                  <time dateTime={post.date} className="text-muted-foreground">
                    {dateFormatter.format(new Date(post.date))}
                  </time>
                </div>
                <h3 className="mt-5 text-pretty font-serif text-xl font-semibold leading-snug">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {post.summary}
                </p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
