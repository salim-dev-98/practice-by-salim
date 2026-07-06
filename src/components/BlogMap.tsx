import blog1 from '../assets/images/blog/blog-1.jpg'
import blog2 from '../assets/images/blog/blog-2.jpg'
import mapImg from '../assets/images/blog/map.jpg'
import arrowIcon from '../assets/images/Vector.png'
import { useScrollReveal } from '../hooks/useScrollReveal'

function ArrowRight() {
  return <img className="btn-arrow" src={arrowIcon} alt="" />
}

const posts = [
  {
    tag: 'Group Travel',
    title: 'The Ultimate Guide to North Myrtle Favorites',
    text: "There's no shortage of things to do in North Myrtle—but we've narrowed it down to our guests' absolute favorites. Whether you're here with family, friends, or someone special, this printable guide gives you the local edge.",
    image: blog1,
  },
  {
    tag: 'Family Planning',
    title: 'Top 10 Things to Do in North Myrtle Beach',
    text: 'When guests arrive at Sea House Villas, they often ask, "What should we do first?" And the truth is—it depends on the vibe you want. Some are here for family fun, others for slow mornings and ocean breezes.',
    image: blog2,
  },
]

function BlogMap() {
  const sectionRef = useScrollReveal('.blog-map-header, .blog-cards, .blog-map-image')

  return (
    <section className="blog-map container" ref={sectionRef}>
      <div className="blog-map-header">
        <div>
          <h2 className="blog-map-title">Plan the Beach Trip</h2>
          <p className="blog-map-subtitle">You'll Talk About for Years</p>
        </div>
        <span className="cta-reveal">
          <a href="#" className="btn btn-primary">
            View All Blogs <ArrowRight />
          </a>
        </span>
      </div>

      <div className="blog-cards">
        {posts.map((post) => (
          <article className="blog-card" key={post.title}>
            <div className="blog-card-photo">
              <img src={post.image} alt={post.title} />
            </div>
            <p className="blog-card-tag">{post.tag}</p>
            <h3 className="blog-card-title">{post.title}</h3>
            <p className="blog-card-text">{post.text}</p>
            <a href="#" className="blog-card-link">
              Plan with this <ArrowRight />
            </a>
          </article>
        ))}
      </div>

      <div className="blog-map-image">
        <img src={mapImg} alt="Map to Sea House Villas" />
      </div>
    </section>
  )
}

export default BlogMap
