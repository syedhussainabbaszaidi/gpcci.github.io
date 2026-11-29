import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" role="main">
      <section className="gp-page-hero">
        <div className="container position-relative py-5 text-center">
          <h1 className="gp-hero-title mb-3">Page Not Found</h1>
          <p className="gp-hero-subtitle mx-auto mb-4">
            The page you are looking for could not be found on the GPCCI website.
          </p>
          <Link href="/" className="gp-btn gp-btn-gold">
            Return to Homepage <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
      </section>
    </main>
  );
}
