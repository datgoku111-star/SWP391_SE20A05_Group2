function DataTable({ columns, rows, onEdit, onDelete, emptyText = 'Không có dữ liệu' }) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.label}</th>
            ))}
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length + 1} className="empty-cell">{emptyText}</td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={row.id}>
                {columns.map((col) => (
                  <td key={col.key}>{col.render ? col.render(row) : row[col.key]}</td>
                ))}
                <td className="actions">
                  {onEdit && <button className="btn btn-light" onClick={() => onEdit(row)}>Sửa</button>}
                  {onDelete && <button className="btn btn-danger" onClick={() => onDelete(row.id)}>Xóa</button>}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default DataTable
