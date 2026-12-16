"use client";

import Link from "next/link";
import { useRef } from "react";
import { ScrollRevealArticle } from "@/components/ui/scroll-reveal-article";
import { AnimatedHeading } from "@/components/ui/animated-heading";
import { ScrollRevealDivider } from "@/components/ui/scroll-reveal-divider";
import { ImageWithSkeleton } from "@/components/ui/image-with-skeleton";

const policyCards = [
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
    id: "quality",
    title: "Quality",
    image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=900&q=85",
    href: "/policy/quality"
  },
  {
    id: "human-rights",
    title: "Human Rights Policy",
    image: "https://images.unsplash.com/photo-1504159506876-f8338247a14a?auto=format&fit=crop&w=900&q=85",
    href: "/policy/human-rights"
  }
];

export default function PolicyPage() {
  const cardTrackRef = useRef<HTMLDivElement>(null);

  const scrollCards = (direction: number) => {
    cardTrackRef.current?.scrollBy({
      behavior: "smooth",
      left: direction * (cardTrackRef.current.clientWidth * 0.8)
    });
  };

  return (
    <main className="policy-page">
      <div className="policy-breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">&gt;</span>
        <span>Our Policy</span>
      </div>

      <section className="policy-hero" aria-labelledby="policy-title">
        <div className="policy-hero-title">
          <AnimatedHeading id="policy-title">Our Ethics Policy</AnimatedHeading>
        </div>
      </section>

      <div className="policy-intro">
        <p>
          Kinetic Electromechanic operates across Nigeria in diverse and complex engineering environments,
          where safety, health, environmental stewardship, and uncompromising ethical conduct are fundamental
          to every project. Consequently, the expectations of our clients, regulatory authorities, and partner
          communities regarding industry integrity and technical excellence are exceptionally high. Our core
          values, at the heart of our Code of Conduct, guide our actions and anchor our relationships with all stakeholders.
        </p>
        <p>
          Our ambition requires us, and all our employees, engineers, and technicians, to conduct ourselves in an
          exemplary manner across every engagement. Our Ethics and Compliance Committee ensures strict compliance
          with this principle and can be contacted by all our external and internal stakeholders regarding any questions
          or reports relating to an ethical risk.
        </p>
      </div>

      <ScrollRevealDivider />

      <section className="policy-more" aria-labelledby="policy-more-title">
        <h2 id="policy-more-title">More</h2>
        <div className="policy-card-track" ref={cardTrackRef}>
          {policyCards.map((card, index) => (
            <ScrollRevealArticle
              className="policy-card"
              id={card.id}
              key={card.title}
              revealDelayMs={index * 80}
            >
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
            </ScrollRevealArticle>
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
