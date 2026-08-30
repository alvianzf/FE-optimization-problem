import { NavLink } from 'react-router-dom'

export default function Nav() {
  return (
    <nav className="nav">
      <span className="brand">PerfDemo</span>
      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/reports">Reports</NavLink>
        <NavLink to="/admin">Admin</NavLink>
      </div>
    </nav>
  )
}
