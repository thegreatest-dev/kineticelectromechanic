import Link from "next/link";
import { SiteBreadcrumbs } from "@/components/ui/site-breadcrumbs";

const electricalProjects = [
  {
    title: "Electrical Maintenance",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?fit=crop&w=1000&q=85&fm=jpg"
  },
  {
    title: "ELV installation",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?fit=crop&w=1000&q=85&fm=jpg"
  },
  {
    title: "LV installation",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?fit=crop&w=1000&q=85&fm=jpg"
  }
];

export default function ElectricalInstallationPage() {
  return (
    <main className="electrical-page">
      <div className="electrical-content">
        <SiteBreadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Our products and services", href: "/services" },
            { label: "Electrical Installation" }
          ]}
        />
        <h1>Electrical Installation</h1>

        <section className="electrical-showcase" aria-label="Electrical installation services">
          <div
            className="electrical-showcase-image"
            role="img"
            aria-label="Electrical transmission and installation work"
          />
          <aside className="electrical-showcase-aside">
            <p className="electrical-eyebrow">Electrical engineering</p>
            <h2>From MV and LV to ELV and instrumentation</h2>
            <p>
              Tailored design, installation and service for the electrical systems your project
              depends on.
            </p>
            <Link href="#electrical-projects" className="electrical-aside-link">
              Explore our work <span aria-hidden="true">▸</span>
            </Link>
          </aside>
        </section>

        <article className="electrical-intro">
          <p>
            Kinetic prides itself on being at the forefront of the design and installation of MV,
            LV, ELV and instrumentation systems. Our expert design, installation and service teams
            evaluate, plan and execute projects tailored to our clients&apos; needs. At Kinetic, we
            focus on delivering value and reliable electrical equipment manufactured by leading
            companies.
          </p>
        </article>

        <section className="electrical-projects" id="electrical-projects" aria-labelledby="electrical-projects-title">
          <h2 id="electrical-projects-title">Electrical Installation Projects</h2>
          <div className="electrical-project-grid">
            {electricalProjects.map((project) => (
              <figure className="electrical-project" key={project.title}>
                <img src={project.image} alt={project.title} loading="lazy" />
                <figcaption>{project.title}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <Link className="electrical-back-link" href="/services">
          Back to all services
        </Link>
      </div>
    </main>
  );
}
