"use client";

import Link from "next/link";
import { useRef } from "react";
import { AnimatedHeading } from "@/components/ui/animated-heading";
import { ScrollRevealDivider } from "@/components/ui/scroll-reveal-divider";
import { ImageWithSkeleton } from "@/components/ui/image-with-skeleton";

const relatedPolicies = [
  {
    id: "ethics",
    title: "Our Ethics Policy",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=85",
    href: "/policy"
  },
  {
    id: "environmental-policy",
    title: "Environmental Policy",
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=85",
    href: "/policy/environmental-policy"
  },
  {
    id: "health-safety-environment",
    title: "Health, Safety & Environment",
    image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=85",
    href: "/policy/health-safety-environment"
  },
  {
    id: "human-rights",
    title: "Human Rights Policy",
    image: "https://images.unsplash.com/photo-1504159506876-f8338247a14a?auto=format&fit=crop&w=900&q=85",
    href: "/policy/human-rights"
  }
];

export default function QualityPolicyPage() {
  const cardTrackRef = useRef<HTMLDivElement>(null);

  const scrollCards = (direction: number) => {
    cardTrackRef.current?.scrollBy({
      behavior: "smooth",
      left: direction * (cardTrackRef.current.clientWidth * 0.8)
    });
  };

  return (
    <main className="quality-page">
      <div className="quality-breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">&gt;</span>
        <Link href="/policy">Our Policy</Link>
        <span aria-hidden="true">&gt;</span>
        <span>Quality</span>
      </div>

      <section className="quality-hero" aria-labelledby="quality-title">
        <div className="quality-hero-title">
          <AnimatedHeading id="quality-title">Quality</AnimatedHeading>
        </div>
      </section>

      <article className="quality-content">
        <p className="quality-lead">
          Kinetic Electromechanic Nigeria Limited is one of the leading companies in Nigeria that
          specializes in planning and executing mechanical and electrical projects. We are committed
          to achieving customer satisfaction by delivering all our projects as per our client&apos;s
          specification/requirements, applicable standards, statutory and regulatory requirements and by
          adhering to safety standards.
        </p>

        <div className="quality-objectives">
          <h2>We shall attain our Quality objectives by:</h2>
          <ul className="quality-objectives-list">
            <li>
              <span className="objective-bullet" aria-hidden="true">•</span>
              <span>Continuous improvement of our quality management system.</span>
            </li>
            <li>
              <span className="objective-bullet" aria-hidden="true">•</span>
              <span>
                Understanding the key success factors of our projects and outlining an efficient
                implementable method statement.
              </span>
            </li>
            <li>
              <span className="objective-bullet" aria-hidden="true">•</span>
              <span>Planned and structured training and development for our employees.</span>
            </li>
            <li>
              <span className="objective-bullet" aria-hidden="true">•</span>
              <span>
                Maintaining the trust placed in us all by all our stakeholders: clients, shareholders,
                employees, sub-contractors, responsible governmental and regulatory authorities and
                communities where we operate.
              </span>
            </li>
            <li>
              <span className="objective-bullet" aria-hidden="true">•</span>
              <span>
                Managing and controlling facilities, processes, quality systems and personnel to
                consistently and cost effectively complete projects and furnish services that meet
                customer needs.
              </span>
            </li>
          </ul>
        </div>

        <div className="quality-dedication">
          <p>
            Kinetic Electromechanic Nigeria Limited is dedicated to quality delivery of all our projects.
          </p>
        </div>
      </article>

      <ScrollRevealDivider />

      <section className="policy-more" aria-labelledby="related-policies-title">
        <h2 id="related-policies-title">More Policies</h2>
        <div className="policy-card-track" ref={cardTrackRef}>
          {relatedPolicies.map((card) => (
            <article className="policy-card" id={card.id} key={card.title}>
              <ImageWithSkeleton
                className="policy-card-image"
                alt={card.title}
                loading="lazy"
                src={card.image}
              />
              <div className="policy-card-content">
                <h3>{card.title}</h3>
                <Link href={card.href}>Find out more <span aria-hidden="true">▸</span></Link>
              </div>
            </article>
          ))}
        </div>
        <div className="policy-slider-controls">
          <button type="button" onClick={() => scrollCards(-1)} aria-label="Show previous policy cards">
            ←
          </button>
          <button type="button" onClick={() => scrollCards(1)} aria-label="Show next policy cards">
            →
          </button>
        </div>
      </section>
    </main>
  );
}
