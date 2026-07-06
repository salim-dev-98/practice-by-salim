import activitiesImg from '../assets/images/localguide/activities.jpg'
import attractionsImg from '../assets/images/localguide/attractions.jpg'
import diningImg from '../assets/images/localguide/dining.jpg'
import eventsImg from '../assets/images/localguide/events.jpg'
import soundtrackImg from '../assets/images/localguide/soundtrack.jpg'
import qrCode from '../assets/images/localguide/qr-code.png'
import spotifyLogo from '../assets/images/localguide/spotify-logo.png'
import arrowIcon from '../assets/images/Vector.png'
import { useScrollReveal } from '../hooks/useScrollReveal'

function ArrowRight() {
  return <img className="btn-arrow" src={arrowIcon} alt="" />
}

const rows = [
  {
    eyebrow: 'Local Guide / Activities',
    headingLine1: 'Activities',
    headingAccent: 'Near',
    headingLine2: 'Sea House Villas',
    text: "At Sea House Villas, we invite you to immerse yourself in the vibrant tapestry of activities that North Myrtle Beach has to offer. Whether you're seeking adrenaline-pumping adventures on the water, leisurely days on the greens, or evenings filled with live entertainment, our coastal haven caters to every inclination.",
    image: activitiesImg,
  },
  {
    eyebrow: 'Local Guide / Attractions',
    headingLine1: 'Local',
    headingAccent: 'Attractions',
    headingLine2: 'Near Sea House Villas',
    text: 'At Sea House Villas, experience the pinnacle of oceanfront living where each moment is accentuated by the rhythmic lull of the Atlantic. Nestled within the Ocean Drive section of North Myrtle Beach, this six-unit condominium complex offers a retreat that encapsulates the essence of the seaside lifestyle.',
    image: attractionsImg,
  },
  {
    eyebrow: 'Local Guide / Dining',
    headingLine1: 'Dining',
    headingAccent: 'Experiences',
    headingLine2: 'Near Sea House Villas',
    text: 'At Sea House Villas, we believe that dining is a key part of your coastal getaway. North Myrtle Beach offers a vibrant culinary scene filled with fresh seafood, waterfront dining, sweet treats, and Southern comfort classics.',
    image: diningImg,
  },
  {
    eyebrow: 'Local Guide / Events',
    headingLine1: 'Annual',
    headingAccent: 'Events',
    headingLine2: 'Near Sea House Villas',
    text: "At Sea House Villas, we invite you to experience the vibrant local events and festivals that make North Myrtle Beach such a special destination throughout the year. From lively parades to summer concerts and holiday magic, there's always something happening just moments from your stay.",
    image: eventsImg,
  },
  {
    eyebrow: 'Local Guide / Music',
    headingLine1: 'Sountrack',
    headingAccent: 'Your',
    headingLine2: 'STay',
    text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries,",
    image: soundtrackImg,
    qr: true,
    flip: true,
  },
]

function LocalGuide() {
  const sectionRef = useScrollReveal('.local-guide-row')

  return (
    <section className="local-guide" id="local-guide" ref={sectionRef}>
      {rows.map((row, i) => (
        <div
          className={`local-guide-row container${i % 2 === 1 ? ' local-guide-row-alt' : ''}`}
          key={row.eyebrow}
        >
          <div className="local-guide-photo">
            <img
              src={row.image}
              alt={row.headingLine1}
              className={row.flip ? 'is-flipped' : undefined}
            />
            {row.qr && (
              <div className="local-guide-qr">
                <img className="local-guide-qr-logo" src={spotifyLogo} alt="Spotify" />
                <img className="local-guide-qr-code" src={qrCode} alt="Spotify QR code" />
              </div>
            )}
          </div>
          <div className="local-guide-text">
            <p className="local-guide-eyebrow">{row.eyebrow}</p>
            <h2 className="local-guide-heading">
              {row.headingLine1} <span className="local-guide-accent">{row.headingAccent}</span>
              <br />
              {row.headingLine2}
            </h2>
            <p className="local-guide-desc">{row.text}</p>
            <span className="cta-reveal">
              <a href="#" className="btn btn-primary">
                Read More <ArrowRight />
              </a>
            </span>
          </div>
        </div>
      ))}
    </section>
  )
}

export default LocalGuide
