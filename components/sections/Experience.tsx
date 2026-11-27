"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { experience } from "@/lib/content";
import RevealText from "@/components/ui/RevealText";
import { cn } from "@/lib/utils";

export default function Experience() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".x-line", { scaleY: 0 }, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: ".x-list", start: "top 70%", end: "bottom 60%", scrub: true },
        });
        gsap.utils.toArray<HTMLElement>(".x-item").forEach((item, i) => {
          gsap.from(item, {
            x: i % 2 ? 60 : -60,
            opacity: 0,
            duration: 1.1,
            ease: "expo.out",
            scrollTrigger: { trigger: item, start: "top 85%", once: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="experience" className="section-y relative">
      <div className="container-x">
        <p className="label mb-6">04 — Опыт</p>
        <RevealText as="h2" className="mb-20 font-display text-[clamp(2.25rem,6vw,5.5rem)] font-bold leading-none tracking-tight">
          Мой <span className="font-serif font-normal italic text-gradient">путь</span>
        </RevealText>

        <ol className="x-list relative">
          <span aria-hidden className="absolute left-[11px] top-0 h-full w-px bg-line md:left-1/2" />
          <span aria-hidden className="x-line absolute left-[11px] top-0 h-full w-px origin-top bg-gradient-to-b from-accent via-accent-2 to-gold md:left-1/2" />
          {experience.map((e, i) => (
            <li
              key={e.place}
              className={cn(
                "x-item relative mb-14 pl-12 last:mb-0 md:w-1/2 md:pl-0",
                i % 2 ? "md:ml-auto md:pl-16" : "md:pr-16 md:text-right",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full border border-line bg-bg",
                  i % 2 ? "md:-left-3" : "md:left-auto md:-right-3",
                )}
              >
                <span className={cn("h-2 w-2 rounded-full bg-accent", e.current && "animate-ping bg-accent-3")} />
              </span>
              <p className={cn("label", e.current && "text-accent-3")}>{e.period}</p>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight md:text-3xl">{e.place}</h3>
              <p className="mt-2 font-serif text-xl italic text-gradient">{e.role}</p>
              <p className="mt-3 text-muted">{e.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
