import { STATUS_COLORS } from '../utils/status'

export default function StatusBadge({ status, size = 'md' }) {
  const color = STATUS_COLORS[status] ?? '#A0A0A8'
  const dotSize = size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2'
  const textSize = size === 'sm' ? 'text-xs' : 'text-sm'

  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`${dotSize} rounded-full shrink-0`} style={{ backgroundColor: color }} />
      <span className={`${textSize} font-medium text-ink`}>{status}</span>
    </span>
  )
}
