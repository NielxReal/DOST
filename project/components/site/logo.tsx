import Image from 'next/image'
import { cn } from '@/lib/utils'

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-3" aria-label="Department of Science and Technology home">
      <span
        className={cn(
          'flex size-11 shrink-0 items-center justify-center',
          inverted && 'rounded-md bg-ink-foreground p-1',
        )}
      >
        <Image
          src="/images/dost-logo.png"
          alt=""
          width={44}
          height={44}
          className="size-full object-contain"
          priority={!inverted}
        />
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={cn(
            'text-[11px] font-medium uppercase tracking-widest',
            inverted ? 'text-ink-foreground/70' : 'text-muted-foreground',
          )}
        >
          Republic of the Philippines
        </span>
        <span className={cn('font-display text-base font-bold md:text-lg', inverted ? 'text-ink-foreground' : 'text-foreground')}>
          Department of Science and Technology
        </span>
      </span>
    </a>
  )
}
