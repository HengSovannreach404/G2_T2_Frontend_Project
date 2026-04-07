import PropTypes from 'prop-types'
import { cardStyles, theme } from '../theme'

function StatCard({ id, title, value, delta, note, icon, iconColor }) {
  return (
    <div className={`${cardStyles} relative p-5 transition-all duration-200 hover:border-slate-700`}>
      {/* Header */}
      <div className="mb-4 flex items-start justify-between">
        <p className={`text-sm ${theme.surface.muted}`}>{title}</p>
        <div className={`rounded-lg p-2 ${iconColor}`}>{icon}</div>
      </div>

      {/* Value */}
      <p className="text-2xl font-semibold">{value}</p>

      {/* Delta */}
      <div className="mt-3 flex items-center gap-2">
        <span className={`rounded-full px-2 py-1 text-xs font-medium ${theme.accent.greenBg} ${theme.accent.green}`}>
          {delta}
        </span>
        <span className={`text-xs ${theme.surface.muted}`}>{note}</span>
      </div>
    </div>
  )
}

StatCard.propTypes = {
  id: PropTypes.string,
  title: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  delta: PropTypes.string.isRequired,
  note: PropTypes.string.isRequired,
  icon: PropTypes.node.isRequired,
  iconColor: PropTypes.string.isRequired,
}

export default StatCard
