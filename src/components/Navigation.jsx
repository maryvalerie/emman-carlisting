import { Link } from 'react-router-dom'
import './Navigation.css'

function Navigation() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo" aria-label="Home">AutoHaven</Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/cars" className="nav-link">
              Cars
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/order" className="nav-link order-btn">
              Order
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navigation
