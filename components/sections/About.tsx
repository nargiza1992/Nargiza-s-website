"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { about, profile } from "@/lib/content";
import Marquee from "@/components/ui/Marquee";
import RevealText from "@/components/ui/RevealText";

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".a-word",
          { opacity: 0.12 },
          {
            opacity: 1,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: { trigger: ".a-text", start: "top 80%", end: "bottom 45%", scrub: true },
          },
        );
        gsap.to(".a-portrait-inner", {
          yPercent: -12,
          ease: "none",
          scrollTrigger: { trigger: ".a-portrait", start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      gsap.utils.toArray<HTMLElement>(".a-count").forEach((el) => {
        const target = Number(el.dataset.value);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => (el.textContent = String(Math.round(obj.v))),
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="about" className="section-y relative">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="label mb-6">01 — Обо мне</p>
          <div className="a-portrait group relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line" data-cursor="Привет!">
            {/* Замените на своё фото: положите /public/images/nargiza.jpg и используйте <Image /> */}
            <div className="a-portrait-inner absolute inset-[-10%] bg-[radial-gradient(circle_at_30%_20%,var(--accent),transparent_55%),radial-gradient(circle_at_80%_70%,var(--accent-2),transparent_50%),radial-gradient(circle_at_40%_90%,var(--accent-3),transparent_45%)] opacity-70 transition-transform duration-[1.2s] ease-[var(--ease-out)] group-hover:scale-110" />
            <div className="ornament absolute inset-0 opacity-30 mix-blend-overlay" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-[clamp(6rem,16vw,12rem)] font-bold text-white/90 mix-blend-overlay transition-transform duration-700 group-hover:scale-95">
                НИ
              </span>
            </div>
            <div className="glass absolute inset-x-4 bottom-4 rounded-2xl p-4">
              <p className="font-display text-sm font-semibold">{profile.fullName}</p>
              <p className="label mt-1">{profile.city}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center lg:col-span-7">
          <RevealText as="h2" className="font-display text-[clamp(2.25rem,5vw,4.5rem)] font-bold leading-[1.02] tracking-tight">
            Объясняю сложное <span className="font-serif font-normal italic text-gradient">просто</span> — и создаю будущее с ИИ
          </RevealText>
          <p className="a-text mt-10 text-[clamp(1.1rem,1.6vw,1.45rem)] leading-relaxed">
            {about.text.split(" ").map((w, i) => (
              <span key={i} className="a-word">
                {w}{" "}
              </span>
            ))}
          </p>

          <dl className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
            {about.stats.map((s, i) => (
              <div key={i} className="glass rounded-2xl p-5">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-4xl font-bold text-gradient">
                  {s.value !== undefined ? (
                    <>
                      <span className="a-count" data-value={s.value}>{s.value}</span>
                      {s.suffix}
                    </>
                  ) : (
                    s.text
                  )}
                </dd>
                <p className="mt-2 text-sm text-muted" aria-hidden>{s.label}</p>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-[clamp(5rem,12vh,9rem)]">
        <Marquee items={about.marquee} />
      </div>
    </section>
  );
}
