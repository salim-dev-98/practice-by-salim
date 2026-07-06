import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../assets/images/logo.png'
import arrowIcon from '../assets/images/Vector.png'

function ArrowRight() {
  return <img className="btn-arrow" src={arrowIcon} alt="" />
}

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <nav className="navbar-links navbar-links-left">
        <NavLink to="/" end>
          Home
        </NavLink>
        <a href="#photos">Photos</a>
        <a href="#amenities">Amenities</a>
      </nav>

      <div className="navbar-logo-wrap">
        <div className="navbar-logo-badge" />
        <NavLink to="/" className="navbar-logo">
          <img src={logo} alt="Sea House Villas" />
        </NavLink>
      </div>

      <nav className="navbar-links navbar-links-right">
        <a href="#reviews">Reviews</a>
        <a href="#local-guide" className="navbar-link-arrow">
          Local Guide
        </a>
        <a href="#book" className="btn btn-primary navbar-book-btn">
          Book Now <ArrowRight />
        </a>
      </nav>

      <button
        className={`navbar-toggle${open ? ' is-open' : ''}`}
        aria-label="Toggle menu"
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav className={`navbar-mobile-menu${open ? ' is-open' : ''}`}>
        <NavLink to="/" end onClick={() => setOpen(false)}>
          Home
        </NavLink>
        <a href="#photos" onClick={() => setOpen(false)}>
          Photos
        </a>
        <a href="#amenities" onClick={() => setOpen(false)}>
          Amenities
        </a>
        <a href="#reviews" onClick={() => setOpen(false)}>
          Reviews
        </a>
        <a href="#local-guide" onClick={() => setOpen(false)}>
          Local Guide
        </a>
        <a href="#book" className="btn btn-primary" onClick={() => setOpen(false)}>
          Book Now
        </a>
      </nav>
    </header>
  )
}

export default Navbar
