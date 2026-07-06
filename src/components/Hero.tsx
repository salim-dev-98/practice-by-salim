import heroBg from '../assets/images/seasidebannerimg.png'
import arrowIcon from '../assets/images/Vector.png'

function ArrowRight() {
  return <img className="btn-arrow" src={arrowIcon} alt="" />
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg" style={{ backgroundImage: `url(${heroBg})` }} />
      <div className="hero-content">
        <h1 className="hero-title hero-anim-left" style={{ animationDelay: '0.1s' }}>
          Refined Coastal
          <br />
          Living
        </h1>
        <p className="hero-subtitle hero-anim-right" style={{ animationDelay: '0.28s' }}>
          On the Shores of North Myrtle Beach
        </p>
        <div className="hero-divider hero-anim" style={{ animationDelay: '0.44s' }} />
        <div className="hero-actions hero-anim-top" style={{ animationDelay: '0.58s' }}>
          <a href="#book" className="btn btn-primary">
            Book Now <ArrowRight />
          </a>
          <a href="#amenities" className="btn btn-secondary">
            Read More <ArrowRight />
          </a>
        </div>
      </div>
      <a href="#amenities" className="hero-scroll-cue" aria-label="Scroll down">
        <span />
      </a>
    </section>
  )
}

export default Hero
