"use client";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export function ScrollRevealDivider() {
  const reveal = useScrollReveal<HTMLHRElement>();

  return <hr className={`section-divider ${reveal.className}`} ref={reveal.ref} />;
}
