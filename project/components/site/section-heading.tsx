import { cn } from '@/lib/utils'

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  className,
}: {
  id: string
  eyebrow: string
  title: string
  description?: string
  className?: string
}) {
  return (
    <div className={cn('flex max-w-2xl flex-col gap-3', className)}>
      <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">
        <span className="h-1 w-6 rounded-full bg-gold" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={id} className="text-3xl font-extrabold text-balance md:text-4xl">
        {title}
      </h2>
      {description && <p className="leading-relaxed text-pretty text-muted-foreground">{description}</p>}
    </div>
  )
}
