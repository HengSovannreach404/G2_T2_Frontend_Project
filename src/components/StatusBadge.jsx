import PropTypes from 'prop-types'
import { statusBadgeColors, statusDotColors, theme } from '../theme'

function StatusBadge({ status, variant = 'pill' }) {
  if (variant === 'dot') {
    return (
      <span className={`inline-flex items-center gap-2 ${statusBadgeColors[status] ?? theme.surface.body}`}>
        <span className={`h-2 w-2 rounded-full ${statusDotColors[status] ?? statusDotColors.default}`} />
        {status}
      </span>
    )
  }

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusBadgeColors[status] ?? theme.accent.grayPill}`}>
      {status}
    </span>
  )
}

StatusBadge.propTypes = {
  status: PropTypes.string.isRequired,
  variant: PropTypes.oneOf(['pill', 'dot']),
}

export default StatusBadge
