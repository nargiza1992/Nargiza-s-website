"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { projects } from "@/lib/content";
import ProjectCover from "@/components/ui/ProjectCover";
import RevealText from "@/components/ui/RevealText";

export default function Work() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => "+=" + distance(),
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        // Искажение карточек от скорости скролла
        const skew = gsap.quickTo(".w-card-inner", "skewX", { duration: 0.6, ease: "power3" });
        const st = ScrollTrigger.create({
          trigger: section.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => skew(gsap.utils.clamp(-5, 5, self.getVelocity() / -600)),
        });

        gsap.utils.toArray<HTMLElement>(".w-card-cover").forEach((cover) => {
          gsap.fromTo(cover, { xPercent: -8 }, {
            xPercent: 8,
            ease: "none",
            scrollTrigger: { trigger: cover, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
          });
        });
        return () => st.kill();
      });
      return () => mm.revert();
    },
    { scope: section },
  );

  return (
    <section ref={section} id="work" className="relative overflow-hidden py-[clamp(5rem,12vh,8rem)] lg:flex lg:h-[100svh] lg:items-center lg:py-0">
      <div ref={track} className="flex flex-col gap-8 px-[clamp(1rem,4vw,3rem)] lg:w-max lg:flex-row lg:items-center lg:gap-10">
        <div className="shrink-0 lg:w-[34vw]">
          <p className="label mb-6">03 — Избранные работы</p>
          <RevealText as="h2" className="font-display text-[clamp(2.5rem,6vw,6rem)] font-bold leading-[0.95] tracking-tight">
            Проекты, которыми я <span className="font-serif font-normal italic text-gradient">горжусь</span>
          </RevealText>
          <p className="mt-6 max-w-sm text-muted">Обучение, тренинги для учителей и digital-творчество с ИИ. Листайте →</p>
        </div>

        {projects.map((p, i) => (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            data-cursor="Открыть"
            className="w-card group block shrink-0 lg:w-[min(42vw,620px)]"
          >
            <div className="w-card-inner will-change-transform">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-line">
                <div className="w-card-cover absolute inset-[-10%]">
                  <ProjectCover project={p} className="h-full w-full transition-transform duration-[1.2s] ease-[var(--ease-out)] group-hover:scale-110" />
                </div>
                <div className="absolute left-4 top-4 flex gap-2">
                  <span className="glass rounded-full px-3 py-1 font-mono text-xs text-white">{p.category}</span>
                </div>
                <span className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#07060b] opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
              <div className="mt-5 flex items-start justify-between gap-6">
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight md:text-2xl">{p.title}</h3>
                  <p className="mt-2 max-w-md text-muted">{p.summary}</p>
                </div>
                <span className="label shrink-0 pt-1">{String(i + 1).padStart(2, "0")}</span>
              </div>
            </div>
          </Link>
        ))}
        <div className="hidden shrink-0 lg:block lg:w-[8vw]" />
      </div>
    </section>
  );
}
