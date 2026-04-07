import PropTypes from 'prop-types'
import { cardStyles, theme } from '../theme'

function DataTable({ title, action, columns, data, footer }) {
  return (
    <section className={`${cardStyles} overflow-hidden`}>
      <div className={`flex items-center justify-between border-b ${theme.surface.border} px-5 py-4`}>
        <h3 className="text-lg font-semibold">{title}</h3>
        {action}
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className={`${theme.surface.bgSubtle} ${theme.surface.muted}`}>
            <tr>
              {columns.map((column) => (
                <th key={column.key} className="px-5 py-3 font-medium">
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr key={row.id ?? idx} className={`border-t ${theme.surface.rowDivider}`}>
                {columns.map((column) => (
                  <td key={column.key} className={`px-5 py-4 ${theme.surface.text}`}>
                    {column.render ? column.render(row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {footer ? <div className={`border-t ${theme.surface.border} px-5 py-4`}>{footer}</div> : null}
    </section>
  )
}

DataTable.propTypes = {
  title: PropTypes.string.isRequired,
  action: PropTypes.node,
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      header: PropTypes.string.isRequired,
      render: PropTypes.func,
    }),
  ).isRequired,
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  footer: PropTypes.node,
}

DataTable.defaultProps = {
  action: null,
  footer: null,
}

export default DataTable
