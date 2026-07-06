import bgImg from '../assets/images/footer-bg.jpg'
import logo from '../assets/images/logo.png'
import { useScrollReveal } from '../hooks/useScrollReveal'

function Footer() {
  const footerRef = useScrollReveal('.footer-row1, .footer-row2')

  return (
    <footer className="footer" style={{ backgroundImage: `url(${bgImg})` }} ref={footerRef}>
      <div className="footer-overlay" />
      <div className="container footer-content">
        <div className="footer-row1">
          <div className="footer-col">
            <h3>
              Group
              <br />
              Getaways
            </h3>
            <div className="footer-col-lists">
              <ul>
                <li>Family Reunions</li>
                <li>Church Retreats</li>
                <li>Sports Teams</li>
              </ul>
              <ul>
                <li>Snowbird Stays</li>
                <li>Remote Work Escapes</li>
                <li>Romantic Getaways</li>
              </ul>
            </div>
          </div>

          <div className="footer-col">
            <h3>
              Quick
              <br />
              Links
            </h3>
            <div className="footer-col-lists">
              <ul>
                <li>Home</li>
                <li>Availability & Booking</li>
              </ul>
              <ul>
                <li>Photo Gallery</li>
                <li>FAQs</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-row2">
          <img className="footer-logo" src={logo} alt="Sea House Villas" />

          <div className="footer-row2-item">
            <h4>Location</h4>
            <p>511 S Ocean Blvd North Myrtle Beach, SC 29582</p>
          </div>
          <div className="footer-row2-item">
            <h4>Contact Us</h4>
            <p className="is-tight">(843) 890-2094</p>
            <p className="is-tight">booking@seahousevillas.com</p>
          </div>
          <div className="footer-row2-item">
            <h4>Stay Connected</h4>
            <div className="footer-socials">
              <a href="#" aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.91h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94z" />
                </svg>
              </a>
              <a href="#" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2c2.72 0 3.06.01 4.12.06 1.06.05 1.79.22 2.43.47.66.26 1.21.6 1.76 1.15.5.5.9 1.1 1.15 1.76.25.64.42 1.37.47 2.43.05 1.06.06 1.4.06 4.12s-.01 3.06-.06 4.12c-.05 1.06-.22 1.79-.47 2.43a4.9 4.9 0 0 1-1.15 1.76 4.9 4.9 0 0 1-1.76 1.15c-.64.25-1.37.42-2.43.47-1.06.05-1.4.06-4.12.06s-3.06-.01-4.12-.06c-1.06-.05-1.79-.22-2.43-.47a4.9 4.9 0 0 1-1.76-1.15 4.9 4.9 0 0 1-1.15-1.76c-.25-.64-.42-1.37-.47-2.43C2.01 15.06 2 14.72 2 12s.01-3.06.06-4.12c.05-1.06.22-1.79.47-2.43.26-.66.6-1.21 1.15-1.76a4.9 4.9 0 0 1 1.76-1.15c.64-.25 1.37-.42 2.43-.47C8.94 2.01 9.28 2 12 2zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.2-8.4a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <p className="footer-copyright">© 2025 Sea House Villas . All Rights Reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
