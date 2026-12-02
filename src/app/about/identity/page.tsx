import Link from "next/link";
import { AnimatedHeading } from "@/components/ui/animated-heading";
import { ScrollRevealDivider } from "@/components/ui/scroll-reveal-divider";
import { ImageWithSkeleton } from "@/components/ui/image-with-skeleton";

export default function IdentityPage() {
  return (
    <main className="identity-page">
      <div className="identity-breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">&gt;</span>
        <Link href="/about">Our Company</Link>
        <span aria-hidden="true">&gt;</span>
        <span>Our Identity</span>
      </div>

      <section className="identity-hero" aria-labelledby="identity-title">
        <div className="identity-hero-title">
          <AnimatedHeading id="identity-title">Our Identity</AnimatedHeading>
        </div>
      </section>

      <div className="identity-intro">
        <p>
          KINETIC ELECTROMECHANIC NIGERIA LIMITED is a Premier Building Services engineering and
          Maintenance Specialists Company in Nigeria. Founded in the year 2007, offers Engineering
          Solutions in Mechanical, Electrical and Plumbing (MEP) for projects and facilities
          maintenance services with head office in Port Harcourt.
        </p>
        <p>
          We lead in emergent roles engaging latest trend in building services and facility
          maintenance. We use best available cost effective technology to give durable, functional
          and best deliverables to our Clients. We are Clients preferred, professionals&apos; choice
          in areas of Electro-Mechanical works comprising HVAC, Plumbing &amp; Drainage, Fire
          Fighting &amp; Protection and Electrical systems, we have successfully delivered iconic
          Projects in Nigeria and played significant role on the sustainability and maintenance of
          the facilities.
        </p>
        <p>
          Our value engineering assessment assist in cost effective system design and analysis to
          stretch best value for money and creates benefits for our Client. We have high HSE policy
          compliance in all our services engagements.
        </p>
      </div>

      <ScrollRevealDivider />

      <section className="identity-ethics" aria-labelledby="ethics-title">
        <ImageWithSkeleton
          className="identity-ethics-image"
          alt="Kinetic Electromechanical worker"
          loading="lazy"
          src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=85"
        />
        <div className="identity-ethics-content">
          <h2 id="ethics-title">Our Policy</h2>
          <p>
            We rely on our values to guide our actions and relationships with our stakeholders,
            taking a collective approach to achieve our ambition of being a world-class player in
            the energy transition.
          </p>
          <Link href="/policy">Find out more <span aria-hidden="true">▸</span></Link>
        </div>
      </section>
    </main>
  );
}