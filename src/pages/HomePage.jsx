import { Link } from 'react-router-dom';
import { specials, testimonials } from '../data/content.js';

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-grid">
          <div>
            <h1 id="hero-title">Little Lemon</h1>
            <p className="subtitle">Chicago</p>
            <p>
              We are a family owned Mediterranean restaurant, focused on traditional
              recipes served with a modern twist.
            </p>
            <Link className="button" to="/booking">Reserve a table</Link>
          </div>
          <div className="hero-art" role="img" aria-label="Illustration of fresh lemons">🍋</div>
        </div>
      </section>

      <section id="specials" className="container section" aria-labelledby="specials-title">
        <h2 id="specials-title">This week's specials</h2>
        <ul className="card-grid">
          {specials.map((dish) => (
            <li key={dish.name}>
              <article className="card">
                <div className="card-art" aria-hidden="true">{dish.icon}</div>
                <div className="card-body">
                  <div className="card-heading">
                    <h3>{dish.name}</h3>
                    <span className="price">{dish.price}</span>
                  </div>
                  <p>{dish.description}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section className="testimonials" aria-labelledby="reviews-title">
        <div className="container section">
          <h2 id="reviews-title">What our guests say</h2>
          <p>Sample reviews for this course project.</p>
          <ul className="card-grid">
            {testimonials.map((review) => (
              <li key={review.name}>
                <figure className="card card-body">
                  <p aria-label={`Rated ${review.rating} out of 5`}>
                    <span aria-hidden="true">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span>
                  </p>
                  <blockquote>{review.text}</blockquote>
                  <figcaption>{review.name}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="about" className="container section" aria-labelledby="about-title">
        <h2 id="about-title">About us</h2>
        <p>
          Little Lemon is run by brothers Mario and Adrian. Their menu draws on family
          recipes from across the Mediterranean and changes with the seasons.
        </p>
      </section>
    </>
  );
}
