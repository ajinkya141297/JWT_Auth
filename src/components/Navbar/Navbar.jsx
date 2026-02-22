import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const token = localStorage.getItem('token')

  // Hide navbar on login page
  if (!token || location.pathname === '/login') return null

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon">⚡</span>
        <span className="brand-name">ReactAuthApp</span>
      </div>

      <ul className="navbar-links">
        <li>
          <NavLink to="/profile" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            👤 Profile
          </NavLink>
        </li>
        <li>
          <NavLink to="/users" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            👥 Users
          </NavLink>
        </li>
        <li>
          <NavLink to="/products" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            🛍️ Products
          </NavLink>
        </li>
      </ul>

      <button className="logout-btn" onClick={handleLogout}>
        🚪 Logout
      </button>
    </nav>
  )
}

export default Navbar
