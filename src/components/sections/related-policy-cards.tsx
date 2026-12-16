"use client";

import Link from "next/link";
import { useRef } from "react";
import { ScrollRevealArticle } from "@/components/ui/scroll-reveal-article";
import { ScrollRevealDivider } from "@/components/ui/scroll-reveal-divider";
import { ImageWithSkeleton } from "@/components/ui/image-with-skeleton";

const policies = [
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
] as const;

type PolicyId = (typeof policies)[number]["id"];

export function RelatedPolicyCards({ currentPolicy }: { currentPolicy: PolicyId }) {
  const cardTrackRef = useRef<HTMLDivElement>(null);
  const relatedPolicies = policies.filter((policy) => policy.id !== currentPolicy);
  const headingId = `related-policies-${currentPolicy}`;

  const scrollCards = (direction: number) => {
    cardTrackRef.current?.scrollBy({
      behavior: "smooth",
      left: direction * (cardTrackRef.current.clientWidth * 0.8)
    });
  };

  return (
    <>
      <ScrollRevealDivider />
      <section className="policy-more" aria-labelledby={headingId}>
        <h2 id={headingId}>More Policies</h2>
        <div className="policy-card-track" ref={cardTrackRef}>
          {relatedPolicies.map((policy, index) => (
            <ScrollRevealArticle
              className="policy-card"
              id={policy.id}
              key={policy.id}
              revealDelayMs={index * 80}
            >
              <ImageWithSkeleton
                className="policy-card-image"
                alt={policy.title}
                loading="lazy"
                src={policy.image}
              />
              <div className="policy-card-content">
                <h3>{policy.title}</h3>
                <Link href={policy.href}>Find out more <span aria-hidden="true">▸</span></Link>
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
    </>
  );
}
