import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="section-label">404</p>
      <h1 className="section-title">Page not found</h1>
      <Link href="/" className="btn btn--primary">Back to Thinkerva.com</Link>
    </main>
  );
}
