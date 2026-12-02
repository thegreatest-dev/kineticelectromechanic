import Link from "next/link";
import { SiteBreadcrumbs } from "@/components/ui/site-breadcrumbs";

const mechanicalProjects = [
  {
    title: "Sewage treatment",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?fit=crop&w=1000&q=85&fm=jpg"
  },
  {
    title: "Water treatment",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?fit=crop&w=1000&q=85&fm=jpg"
  },
  {
    title: "Fire Fighting",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?fit=crop&w=1000&q=85&fm=jpg"
  },
  {
    title: "HVAC installation",
    image: "https://images.unsplash.com/photo-1631545806609-4b9c9b8f3c7c?fit=crop&w=1000&q=85&fm=jpg"
  },
  {
    title: "Plumbing installation",
    image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?fit=crop&w=1000&q=85&fm=jpg"
  }
];

const airConditioningSystems = [
  "VRF Systems",
  "Chillers",
  "Split & Mini Central Systems",
  "Services & Maintenance"
];

export default function MechanicalInstallationPage() {
  return (
    <main className="mechanical-page">
      <SiteBreadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Our products and services", href: "/services" },
          { label: "Mechanical Installation" }
        ]}
      />
      <section className="mechanical-hero" aria-labelledby="mechanical-title">
        <div className="mechanical-hero-title">
          <h1 id="mechanical-title">Mechanical Installation</h1>
        </div>
      </section>

      <div className="mechanical-content">
        <article className="mechanical-intro">
          <p>
            Kinetic purchases plumbing materials directly from leading manufacturers worldwide.
            This reduces costs for our customers while ensuring that we use the latest cutting-edge
            materials. Our expertise also includes firefighting equipment, helping ensure that
            buildings are protected by both automatic and manual fire protection systems.
          </p>
          <p>
            An added Kinetic advantage is that we own the heavy equipment used in our projects.
            This saves our customers extra fees and avoids delays that can happen when the right
            equipment is unavailable.
          </p>
        </article>

        <section className="mechanical-systems" aria-labelledby="mechanical-systems-title">
          <h2 id="mechanical-systems-title">Air-conditioning Design &amp; Installation</h2>
          <ul>
            {airConditioningSystems.map((system) => (
              <li key={system}>{system}</li>
            ))}
          </ul>
        </section>

        <section className="mechanical-projects" aria-labelledby="mechanical-projects-title">
          <h2 id="mechanical-projects-title">Our Mechanical Expertise</h2>
          <div className="mechanical-project-grid">
            {mechanicalProjects.map((project) => (
              <figure className="mechanical-project" key={project.title}>
                <img src={project.image} alt={project.title} loading="lazy" />
                <figcaption>{project.title}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <Link className="mechanical-back-link" href="/services">
          Back to all services
        </Link>
      </div>
    </main>
  );
}
