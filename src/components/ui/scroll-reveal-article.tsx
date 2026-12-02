"use client";

import type { CSSProperties, ReactNode } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

interface ScrollRevealArticleProps {
  children: ReactNode;
  className: string;
  id?: string;
  revealDelayMs?: number;
}

export function ScrollRevealArticle({
  children,
  className,
  id,
  revealDelayMs = 0
}: ScrollRevealArticleProps) {
  const reveal = useScrollReveal<HTMLElement>();
  const style: CSSProperties & { "--reveal-delay": string } = {
    "--reveal-delay": `${revealDelayMs}ms`
  };

  return (
    <article
      className={`${className} ${reveal.className}`}
      id={id}
      ref={reveal.ref}
      style={style}
    >
      {children}
    </article>
  );
}
