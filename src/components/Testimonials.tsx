import { useScrollReveal } from '../hooks/useScrollReveal'

function Star() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
    </svg>
  )
}

const reviews = [
  {
    name: 'David',
    meta: 'Stayed with us Aug 2023',
    text: 'Very nice place to stay. Everyone in our party said they would stay again and loved the view and location.',
  },
  {
    name: 'Alicia',
    meta: 'Stayed with us Mar 2024',
    text: 'Condo was nice, spacious and clean. It had beautiful views. Would definitely recommend to friends and family.',
  },
  {
    name: 'Samuel',
    meta: 'Stayed with us Aug 2023',
    text: 'View was incredible, short walk to the beach house was clean and had everything we needed for our stay.',
  },
  {
    name: 'Jazmine',
    meta: 'Stayed with us Apr 2024',
    text: 'Nice place to stay! The host was very friendly and responsive. Would definitely book again next year.',
  },
]

const loopedReviews = [...reviews, ...reviews]

function Testimonials() {
  const sectionRef = useScrollReveal('.testimonials-heading')

  return (
    <section className="testimonials" id="reviews" ref={sectionRef}>
      <div className="container testimonials-heading">
        <p className="testimonials-eyebrow">
          Read what guests have to say about their stay at
        </p>
        <h2 className="testimonials-title">SEA House Villa</h2>
      </div>

      <div className="testimonials-track">
        <div className="testimonials-track-inner">
          {loopedReviews.map((r, i) => (
            <div className="testimonial-card" key={`${r.name}-${i}`}>
              <div className="testimonial-stars">
                <Star />
                <Star />
                <Star />
                <Star />
                <Star />
              </div>
              <p className="testimonial-text">{r.text}</p>
              <p className="testimonial-name">{r.name}</p>
              <p className="testimonial-meta">{r.meta}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
