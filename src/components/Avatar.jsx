import PropTypes from 'prop-types'
import { theme } from '../theme'

function Avatar({ name, size = 'md' }) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const sizeClasses = size === 'sm' ? 'h-8 w-8 text-xs' : 'h-10 w-10 text-sm'

  return (
    <div
      className={`${sizeClasses} flex items-center justify-center rounded-full ${theme.surface.bgMuted} font-semibold ${theme.accent.cyan}`}
    >
      {initials}
    </div>
  )
}

Avatar.propTypes = {
  name: PropTypes.string.isRequired,
  size: PropTypes.oneOf(['sm', 'md']),
}

export default Avatar
