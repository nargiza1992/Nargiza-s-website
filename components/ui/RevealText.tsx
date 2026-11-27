"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  className?: string;
  type?: "lines" | "words" | "chars";
  delay?: number;
};

/** Текст появляется из маски построчно/по словам при входе во вьюпорт. */
export default function RevealText({ children, as = "h2", className, type = "lines", delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as React.ElementType;

  useGSAP(
    () => {
      if (!ref.current) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(ref.current!, {
          type: type === "chars" ? "chars,words,lines" : type === "words" ? "words,lines" : "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) => {
            const targets = type === "chars" ? self.chars : type === "words" ? self.words : self.lines;
            return gsap.from(targets, {
              yPercent: 110,
              duration: 1.1,
              ease: "expo.out",
              stagger: type === "chars" ? 0.02 : 0.08,
              delay,
              scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
            });
          },
        });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={cn(className)}>
      {children}
    </Tag>
  );
}
