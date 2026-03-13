import { translateTag } from '../../utils/i18n'
import { cn } from '../../utils/cn'

type BadgeProps = {
  children: string
  tone?: 'dark' | 'soft'
}

export const Badge = ({ children, tone = 'soft' }: BadgeProps) => (
  <span
    className={cn(
      'inline-flex rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em]',
      tone === 'dark' ? 'bg-ink text-white' : 'bg-white/85 text-ink ring-1 ring-black/10',
    )}
  >
    {children === 'New' || children === 'Best Seller' || children === 'Limited'
      ? translateTag(children)
      : children}
  </span>
)
