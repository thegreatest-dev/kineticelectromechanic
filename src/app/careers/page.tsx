import Link from "next/link";
import { ImageWithSkeleton } from "@/components/ui/image-with-skeleton";
import { SiteBreadcrumbs } from "@/components/ui/site-breadcrumbs";

export default function CareersPage() {
  return (
    <main className="careers-page">
      <SiteBreadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Make progress with us", href: "/careers" },
          { label: "Get ahead in your career" }
        ]}
      />

      <section className="careers-banner" aria-label="Career opportunities at Kinetic">
        <ImageWithSkeleton
          className="careers-banner-image"
          alt="Colleagues collaborating on an engineering project"
          loading="eager"
          src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2200&q=85"
        />
      </section>

      <div className="careers-content">
        <h1>Get ahead in your career</h1>

        <section className="careers-callout" id="opportunities">
          <p>
            Bring your skills to a team building dependable electromechanical systems. Work
            alongside engineers, technicians and project teams on solutions that support
            businesses and communities across Nigeria.
          </p>
        </section>

        <section className="careers-purpose" aria-labelledby="careers-purpose-title">
          <h2 id="careers-purpose-title">Do work that makes a difference</h2>
          <p>
            From design and installation to commissioning and maintenance, our teams contribute
            to infrastructure that people and businesses rely on. We value practical thinking,
            care for safety and collaboration across disciplines.
          </p>
        </section>

        <section className="careers-feature" id="teams" aria-labelledby="careers-feature-title">
          <ImageWithSkeleton
            className="careers-feature-image"
            alt="Engineers working together at a solar energy installation"
            loading="lazy"
            src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=85"
          />
          <div className="careers-feature-copy">
            <h2 id="careers-feature-title">Work on projects that matter</h2>
            <p>
              Our work spans electrical, mechanical, plumbing and facility services. Each project
              brings opportunities to solve practical challenges, share expertise and deliver
              systems that meet our clients&apos; needs.
            </p>
          </div>
        </section>

        <section className="careers-development" id="development" aria-labelledby="careers-development-title">
          <div>
            <p className="careers-development-eyebrow">Learning and development</p>
            <h2 id="careers-development-title">Build your capabilities over time</h2>
            <p>
              We value continuous learning, knowledge-sharing and professional growth. Bring your
              curiosity, develop your skills through collaboration, and contribute to safe,
              high-quality project delivery.
            </p>
          </div>
          <Link className="careers-contact-link" href="mailto:careers@kineticelectromechanic.com">
            Contact our careers team
          </Link>
        </section>
      </div>
    </main>
  );
}
