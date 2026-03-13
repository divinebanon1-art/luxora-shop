import { Button } from './Button'

type EmptyStateProps = {
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
}

export const EmptyState = ({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) => (
  <div className="rounded-[2rem] border border-black/10 bg-white p-8 text-center shadow-soft">
    <div className="mx-auto mb-5 h-20 w-20 rounded-full bg-mist" />
    <h3 className="font-display text-3xl text-ink">{title}</h3>
    <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-black/60">{description}</p>
    {actionLabel && onAction ? (
      <Button className="mt-6" onClick={onAction}>
        {actionLabel}
      </Button>
    ) : null}
  </div>
)
