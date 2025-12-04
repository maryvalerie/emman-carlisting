import { Link } from 'react-router-dom'
import './HomePage.css'

function HomePage() {
  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1>Welcome to AutoHaven</h1>
          <p>Find your perfect car today</p>
          <Link to="/cars" className="cta-button">
            Browse Cars
          </Link>
        </div>
      </div>


      <section className="cta-section">
        <h2>Ready to find your next car?</h2>
        <Link to="/cars" className="secondary-button">
          View All Cars
        </Link>
      </section>
    </div>
  )
}

export default HomePage
