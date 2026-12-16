"use client";

import Link from "next/link";
import { useRef } from "react";
import { AnimatedHeading } from "@/components/ui/animated-heading";
import { ScrollRevealDivider } from "@/components/ui/scroll-reveal-divider";
import { ImageWithSkeleton } from "@/components/ui/image-with-skeleton";

const relatedPolicies = [
  {
    id: "quality",
    title: "Quality",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=85",
    href: "/policy/quality"
  },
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
    id: "human-rights",
    title: "Human Rights Policy",
    image: "https://images.unsplash.com/photo-1504159506876-f8338247a14a?auto=format&fit=crop&w=900&q=85",
    href: "/policy/human-rights"
  }
];

export default function HealthSafetyEnvironmentPage() {
  const cardTrackRef = useRef<HTMLDivElement>(null);

  const scrollCards = (direction: number) => {
    cardTrackRef.current?.scrollBy({
      behavior: "smooth",
      left: direction * (cardTrackRef.current.clientWidth * 0.8)
    });
  };

  return (
    <main className="hse-page">
      <div className="hse-breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">&gt;</span>
        <Link href="/policy">Our Policy</Link>
        <span aria-hidden="true">&gt;</span>
        <span>Health, Safety &amp; Environment</span>
      </div>

      <section className="hse-hero" aria-labelledby="hse-title">
        <div className="hse-hero-title">
          <AnimatedHeading id="hse-title">Health, Safety &amp; Environment</AnimatedHeading>
        </div>
      </section>

      <article className="hse-content">
        <p className="hse-lead">
          It is the Policy of Kinetic Electromechanic Nig. Ltd to conduct all activities in a manner
          that the Health and Safety of all employees, subcontractors and the communities of the work
          areas are properly safeguarded. Kinetic Electromechanic Nig. Ltd will conduct its activities in
          line with our safety guidelines, the requirements of our clients and all relevant government
          requirements.
        </p>

        <p>
          Kinetic Electromechanic Nig. Ltd is dedicated to the precept of maintaining the highest possible
          safety standards, with the same dedication as in our services and considers these two objectives
          to be inseparable. An efficient operation is a safe operation and no operation can be considered
          to be efficient if it is not safe.
        </p>

        <div className="hse-maxim">
          <p>ALL ACCIDENTS ARE PREVENTABLE. This maxim is the heart of our Safety Policy.</p>
        </div>

        <p>
          Kinetic Electromechanic Nig. Ltd will educate all personnel in proper safety awareness. All new
          employees will attend an Indoctrination/Orientation Course. Kinetic Electromechanic Nig. Ltd
          considers that it is the duty of all employees to prevent self-injury and to safeguard against
          injury to co-workers. All Kinetic Electromechanic Nig. Ltd Personnel will adhere to the
          procedures for reporting unsafe acts and working practices, LTIs, and near misses. Accurate
          reporting will give Management the opportunity to identify and eliminate the causes of LTIs and
          near misses, which is the ultimate goal of our Safety Policy.
        </p>

        <p>
          All Subcontractors will be expected to conduct their activities in such a way that it is
          completely in line with the Company&apos;s Safety Policy. Our goal is to work together in
          improving our awareness of our own Safety as well as the Safety of all persons involved in our
          operations.
        </p>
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
