"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface HeroSlide {
  src: string;
  alt: string;
}

interface HeroSectionProps {
  slides: HeroSlide[];
}

export function HeroSection({ slides }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const activeSlide = slides[activeIndex];
  const slideCount = slides.length;

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsPlaying(true);
    }
  }, []);

  useEffect(() => {
    if (!isPlaying || slideCount < 2) return;

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % slideCount);
    }, 6000);

    return () => window.clearInterval(intervalId);
  }, [activeIndex, isPlaying, slideCount]);

  return (
    <section
      className="hero"
      aria-labelledby="hero-title"
      aria-roledescription="carousel"
    >
      <div className="hero-image" role="img" aria-label={activeSlide.alt}>
        {slides.map((slide, index) => (
          <div
            aria-hidden="true"
            className={`hero-slide${index === activeIndex ? " is-active" : ""}`}
            key={`${slide.src}-${index}`}
            style={{ backgroundImage: `url("${slide.src}")` }}
          />
        ))}
        <div className="image-overlay" />
      </div>
      <div className="hero-copy">
        <p className="eyebrow">Kinetic electromechanic</p>
        <h1 id="hero-title">
          <span className="hero-title-line">Engineering motion —</span>
          <span className="hero-title-line">powering a more</span>
          <span className="hero-title-line">dynamic future.</span>
        </h1>
        <p className="hero-description">
          We design dependable electromechanical systems that move industries
          forward and shape the infrastructure of tomorrow.
        </p>
        <Link className="hero-button" href="/projects">Explore our work</Link>
        <div className="hero-controls" aria-label="Hero carousel controls">
          <button
            type="button"
            aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
            onClick={() => setIsPlaying((playing) => !playing)}
          >
            <img
              src={isPlaying ? "/icons/pause.png" : "/icons/play.png"}
              alt=""
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => setActiveIndex((index) => (index - 1 + slideCount) % slideCount)}
          >
            <img className="arrow-previous" src="/icons/arrow.png" alt="" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => setActiveIndex((index) => (index + 1) % slideCount)}
          >
            <img src="/icons/arrow.png" alt="" aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className={`hero-progress${isPlaying ? "" : " is-paused"}`} aria-hidden="true">
        <span key={activeIndex} />
      </div>
    </section>
  );
}
