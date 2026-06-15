import { Link } from 'react-router-dom'

function Sidebar() {
  return (
    <aside className="app-sidebar">
      <nav>
        <ul>
          <li><Link to="/dashboard">Dashboard</Link></li>
          <li><Link to="/checkin">Check-in</Link></li>
          <li><Link to="/profile">Hồ sơ</Link></li>
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar
