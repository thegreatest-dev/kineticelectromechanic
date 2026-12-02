import Link from "next/link";
import { AnimatedHeading } from "@/components/ui/animated-heading";
import { SiteBreadcrumbs } from "@/components/ui/site-breadcrumbs";

export default function SustainabilityPage() {
  return (
    <main className="sustainability-page">
      <SiteBreadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Our Policy", href: "/policy" },
          { label: "Sustainability" }
        ]}
      />
      <section className="sustainability-hero" aria-labelledby="sustainability-title">
        <AnimatedHeading id="sustainability-title">Our Sustainability Approach</AnimatedHeading>
      </section>

      <article className="sustainability-content">
        <p>
          Kinetic Electromechanical places sustainable development at the heart of its strategy,
          projects and operations, working to contribute to the well-being of the communities where
          we operate.
        </p>
        <p>
          Our approach guides how we conduct our activities and supports progress toward the United
          Nations <a href="https://sdgs.un.org/goals">Sustainable Development Goals</a> (SDGs).
        </p>
        <Link className="sustainability-back-link" href="/policy">
          Back to Our Policy
        </Link>
      </article>
    </main>
  );
}
