import Link from "next/link";
import { SiteBreadcrumbs } from "@/components/ui/site-breadcrumbs";

const plumbingServices = [
  "Plumbing system design and installation",
  "Water piping systems",
  "Drainage systems",
  "Water treatment plants",
  "Sewage treatment plants",
  "Effluent treatment plants",
  "Firefighting systems",
  "Fire protection installations"
];

export default function PlumbingInstallationPage() {
  return (
    <main className="plumbing-page">
      <SiteBreadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Our products and services", href: "/services" },
          { label: "Plumbing Systems Design & Installation" }
        ]}
      />

      <section className="plumbing-hero" aria-labelledby="plumbing-title">
        <div
          className="plumbing-hero-image"
          role="img"
          aria-label="Plumbing and water system installation"
        />
        <div className="plumbing-hero-title">
          <h1 id="plumbing-title">Plumbing Systems Design &amp; Installation</h1>
        </div>
      </section>

      <div className="plumbing-content">
        <article className="plumbing-intro">
          <p>
            We provide plumbing and associated mechanical building services covering water
            distribution, drainage and treatment infrastructure. Our services also extend to
            firefighting and fire protection systems for buildings and facilities.
          </p>
          <p>
            We support the installation of essential water and fire protection infrastructure, with
            a focus on functional systems that meet the requirements of each project.
          </p>
        </article>

        <section className="plumbing-services" aria-labelledby="plumbing-services-title">
          <h2 id="plumbing-services-title">Our services include:</h2>
          <ul>
            {plumbingServices.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </section>

        <Link className="plumbing-back-link" href="/services">
          Back to all services
        </Link>
      </div>
    </main>
  );
}
