export function SectionHeading({
  eyebrow,
  title,
  id,
}: {
  eyebrow: string
  title: string
  id: string
}) {
  return (
    <div className="mb-12">
      <p className="text-sm font-medium uppercase tracking-widest text-primary">{eyebrow}</p>
      <h2 id={id} className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
    </div>
  )
}

export function SubHeading({
  children,
  className = 'mb-6',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <h3
      className={`${className} text-xs font-semibold uppercase tracking-widest text-muted-foreground`}
    >
      {children}
    </h3>
  )
}
