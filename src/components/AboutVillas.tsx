import gallery1 from '../assets/images/about/gallery-1.jpg'
import gallery2 from '../assets/images/about/gallery-2.jpg'
import gallery3 from '../assets/images/about/gallery-3.jpg'
import gallery4 from '../assets/images/about/gallery-4.jpg'
import gallery5 from '../assets/images/about/gallery-5.jpg'
import iconBedroom from '../assets/images/about/icon-bedroom.png'
import iconOceanview from '../assets/images/about/icon-oceanview.png'
import iconPool from '../assets/images/about/icon-pool.png'
import iconPet from '../assets/images/about/icon-pet.png'
import iconKitchen from '../assets/images/about/icon-kitchen.png'
import iconWifi from '../assets/images/about/icon-wifi.png'
import arrowIcon from '../assets/images/Vector.png'
import { useScrollReveal } from '../hooks/useScrollReveal'

const features = [
  { icon: iconBedroom, label: '4 Bedrooms / 3 Bathrooms' },
  { icon: iconOceanview, label: 'Oceanfront Views & Private Balcony' },
  { icon: iconPool, label: 'Large Pool (May-Oct) & Free Parking' },
  { icon: iconPet, label: 'Pet Friendly & Family Ready' },
  { icon: iconKitchen, label: 'Full Kitchen + Washer/Dryer' },
  { icon: iconWifi, label: 'Free High-Speed WiFi & Smart TVs' },
]

const gallery = [gallery1, gallery3, gallery4, gallery2, gallery5, gallery2]

function AboutVillas() {
  const sectionRef = useScrollReveal(
    '.about-intro, .features-eyebrow, .features-grid, .photo-grid'
  )

  return (
    <section className="about" id="amenities" ref={sectionRef}>
      <div className="container about-intro">
        <p className="about-eyebrow">About the Villas</p>
        <h2 className="about-title">
          Your North Myrtle
          <br />
          Beach Escape
        </h2>
        <p className="about-text">
          At Sea House Villas, experience the pinnacle of oceanfront living where each moment is
          accentuated by the rhythmic call of the Atlantic. Nestled within the Ocean Drive section
          of North Myrtle Beach, this six-unit condominium complex offers a retreat that
          encapsulates the essence of the seaside lifestyle.
        </p>
        <span className="cta-reveal">
          <a href="#photos" className="btn btn-primary">
            Learn More
            <img className="btn-arrow" src={arrowIcon} alt="" />
          </a>
        </span>
      </div>

      <div className="container features-row">
        <p className="features-eyebrow">Key Features</p>
        <div className="features-grid">
          {features.map((f) => (
            <div className="feature-item" key={f.label}>
              <span className="feature-icon">
                <img src={f.icon} alt="" />
              </span>
              <span className="feature-label">{f.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="container photo-grid" id="photos">
        {gallery.map((src, i) => (
          <div className="photo-grid-item" key={i}>
            <img src={src} alt="Sea House Villas" />
            <div className="photo-grid-overlay">
              <span className="photo-grid-overlay-serif">Seaside</span>
              <span className="photo-grid-overlay-script">luxury</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default AboutVillas
