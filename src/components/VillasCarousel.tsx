import sectionBg from '../assets/images/about/gallery-5.jpg'
import logo from '../assets/images/logo.png'
import cardB3 from '../assets/images/villas/card-b3.jpg'
import cardB1 from '../assets/images/villas/card-b1.jpg'
import cardA1 from '../assets/images/villas/card-a1.jpg'
import cardA3 from '../assets/images/villas/card-a3.jpg'
import iconBedroom from '../assets/images/about/icon-bedroom.png'
import iconBathroom from '../assets/images/villas/icon-bathroom.png'
import iconSqft from '../assets/images/villas/icon-sqft.png'
import iconGuests from '../assets/images/villas/icon-guests.png'

const units = [
  {
    id: 'b3',
    title: 'Sea House Villas: Unit B3',
    description:
      'Immerse yourself in pure luxury with a stunning 4-bedroom unit, expansive living area, and a private pool, ensuring an unforgettable beachside experience!',
    photo: cardB3,
    beds: 4,
    baths: 3,
    sqft: '1200 ft2',
    guests: 10,
  },
  {
    id: 'b1',
    title: 'Sea House Villas: Unit B1',
    description:
      '4-bedroom oasis with private pool, coastal charm, and endless relaxation for the ultimate beach vacation!',
    photo: cardB1,
    beds: 4,
    baths: 3,
    sqft: '1200 ft2',
    guests: 10,
  },
  {
    id: 'a1',
    title: 'Sea House Villas: Unit A1',
    description:
      'Beachfront Bliss: Create lasting memories in this oceanfront 4-bedroom unit, boasting a spacious living area and a private pool for ultimate relaxation!',
    photo: cardA1,
    beds: 4,
    baths: 3,
    sqft: '1200 ft2',
    guests: 10,
  },
  {
    id: 'a3',
    title: 'Sea House Villas: Unit A3',
    description:
      'Embrace a stunning 4-bedroom unit featuring a private pool and spacious living area. Craft unforgettable memories in absolute style!',
    photo: cardA3,
    beds: 4,
    baths: 3,
    sqft: '1200 ft2',
    guests: 10,
  },
]

const loopedUnits = [...units, ...units]

function VillasCarousel() {
  return (
    <section className="villas" style={{ backgroundImage: `url(${sectionBg})` }}>
      <div className="villas-overlay" />
      <div className="villas-heading">
        <span className="villas-heading-serif">SeaSide</span>
        <span className="villas-heading-script">luxury</span>
      </div>

      <div className="villas-track">
        <div className="villas-track-inner">
          {loopedUnits.map((unit, i) => (
            <article
              className={`villa-card${i % units.length === 0 ? ' villa-card-featured' : ''}`}
              key={`${unit.id}-${i}`}
            >
              <h3 className="villa-card-title">{unit.title}</h3>
              <p className="villa-card-desc">{unit.description}</p>
              <div className="villa-card-stats">
                <span>
                  <img src={iconBedroom} alt="" /> {unit.beds}
                </span>
                <span>
                  <img src={iconBathroom} alt="" /> {unit.baths}
                </span>
                <span>
                  <img src={iconGuests} alt="" /> {unit.guests}
                </span>
                <span>
                  <img src={iconSqft} alt="" /> {unit.sqft}
                </span>
              </div>
              <div className="villa-card-photo">
                <img src={unit.photo} alt={unit.title} />
                <div className="villa-card-photo-fade" />
                <img className="villa-card-logo" src={logo} alt="" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default VillasCarousel
