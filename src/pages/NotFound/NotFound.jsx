import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[80vh] flex-col items-center justify-center pt-24 text-center">
      <p className="text-gradient text-7xl font-extrabold">404</p>
      <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
      <p className="mt-2 text-muted">The page you are looking for doesn’t exist or has moved.</p>
      <Link to="/" className="btn-primary mt-8">Back to home</Link>
    </section>
  );
}
