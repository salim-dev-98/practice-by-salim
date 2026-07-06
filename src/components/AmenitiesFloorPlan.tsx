import floorplan from '../assets/images/amenities/floorplan.png'
import iconAirConditioning from '../assets/images/amenities/icons/air-conditioning.png'
import iconHeater from '../assets/images/amenities/icons/heater.png'
import iconLivingRoom from '../assets/images/amenities/icons/living-room.png'
import iconWifi from '../assets/images/amenities/icons/wifi.png'
import iconCoffeeTeaMaker from '../assets/images/amenities/icons/coffee-tea-maker.png'
import iconDiningArea from '../assets/images/amenities/icons/dining-area.png'
import iconStove from '../assets/images/amenities/icons/stove.png'
import iconDishwasher from '../assets/images/amenities/icons/dishwasher.png'
import iconKingQueenBed from '../assets/images/amenities/icons/king-queen-bed.png'
import iconLinensProvided from '../assets/images/amenities/icons/linens-provided.png'
import iconHangers from '../assets/images/amenities/icons/hangers.png'
import iconCupboards from '../assets/images/amenities/icons/cupboards.png'
import iconBathtub from '../assets/images/amenities/icons/bathtub.png'
import iconPrivateBathroom from '../assets/images/amenities/icons/private-bathroom.png'
import iconSoapShampoo from '../assets/images/amenities/icons/soap-shampoo.png'
import iconTowels from '../assets/images/amenities/icons/towels.png'
import iconBalcony from '../assets/images/amenities/icons/balcony.png'
import iconSwimmingPool from '../assets/images/amenities/icons/swimming-pool.png'
import iconPlayArea from '../assets/images/amenities/icons/play-area.png'
import iconPatioDeck from '../assets/images/amenities/icons/patio-deck.png'
import { useScrollReveal } from '../hooks/useScrollReveal'

const categories = [
  {
    title: 'Living Area',
    items: [
      { icon: iconAirConditioning, label: 'Air conditioning' },
      { icon: iconHeater, label: 'Heater' },
      { icon: iconLivingRoom, label: 'Living room' },
      { icon: iconWifi, label: 'Wifi' },
    ],
  },
  {
    title: 'Kitchen',
    items: [
      { icon: iconCoffeeTeaMaker, label: 'Coffee/Tea maker' },
      { icon: iconDiningArea, label: 'Dining area' },
      { icon: iconStove, label: 'Stove' },
      { icon: iconDishwasher, label: 'Dishwasher' },
    ],
  },
  {
    title: 'Bedrooms',
    items: [
      { icon: iconKingQueenBed, label: 'King/Queen bed' },
      { icon: iconLinensProvided, label: 'Linens provided' },
      { icon: iconHangers, label: 'Hangers' },
      { icon: iconCupboards, label: 'Cupboards' },
    ],
  },
  {
    title: 'Bathrooms',
    items: [
      { icon: iconBathtub, label: 'Bathtub' },
      { icon: iconPrivateBathroom, label: 'Private bathroom' },
      { icon: iconSoapShampoo, label: 'Soap/Shampoo' },
      { icon: iconTowels, label: 'Towels' },
    ],
  },
  {
    title: 'Outdoors',
    items: [
      { icon: iconBalcony, label: 'Balcony' },
      { icon: iconSwimmingPool, label: 'Swimming pool' },
      { icon: iconPlayArea, label: 'Play Area' },
      { icon: iconPatioDeck, label: 'Patio/Deck' },
    ],
  },
]

function AmenitiesFloorPlan() {
  const sectionRef = useScrollReveal('.amenities-content, .amenities-floorplan, .amenities-grid')

  return (
    <section className="amenities container" ref={sectionRef}>
      <div className="amenities-content">
        <p className="amenities-eyebrow">Amenities & Floor Plan</p>
        <h2 className="amenities-title">
          Every <span className="amenities-title-script">Comfort,</span>
          <br />
          Thoughtfully
          <br />
          Included
        </h2>

        <div className="amenities-grid">
          {categories.map((cat) => (
            <div className="amenities-category" key={cat.title}>
              <h3 className="amenities-category-badge">{cat.title}</h3>
              <ul>
                {cat.items.map((item) => (
                  <li key={item.label}>
                    <img src={item.icon} alt="" />
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="amenities-floorplan">
        <img src={floorplan} alt="Sea House Villas floor plan" />
      </div>
    </section>
  )
}

export default AmenitiesFloorPlan
