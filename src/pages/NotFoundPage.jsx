import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="container section narrow">
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link className="button" to="/">Back to home</Link>
    </section>
  );
}
