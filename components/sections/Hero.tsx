"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { onPreloaderDone } from "@/lib/utils";
import { profile } from "@/lib/content";
import RoleScramble from "@/components/ui/RoleScramble";
import Clock from "@/components/ui/Clock";
import MagneticButton from "@/components/ui/MagneticButton";
import { scrollToTarget } from "@/components/providers/SmoothScroll";

const HeroScene = dynamic(() => import("@/components/canvas/HeroScene"), { ssr: false });

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;
      const el = root.current!;
      const lines = el.querySelectorAll(".h-line > span");
      const fades = el.querySelectorAll(".h-fade");
      const canvas = el.querySelector(".h-canvas");
      gsap.set(lines, { yPercent: 110 });
      gsap.set(fades, { opacity: 0, y: 20 });
      gsap.set(canvas, { opacity: 0 });

      const off = onPreloaderDone(
        contextSafe!(() => {
          const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
          tl.to(canvas, { opacity: 1, duration: 2.2, ease: "power2.out" }, 0)
            .to(lines, { yPercent: 0, duration: 1.4, stagger: 0.12 }, 0.1)
            .to(fades, { opacity: 1, y: 0, duration: 1.2, stagger: 0.08 }, 0.6);
        }),
      );

      // Параллакс текста при скролле
      gsap.to(".h-content", {
        yPercent: -25,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      return off;
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div className="aurora">
        <span style={{ width: "45vw", height: "45vw", left: "-10%", top: "-10%", background: "var(--accent)" }} />
        <span style={{ width: "35vw", height: "35vw", right: "-5%", top: "30%", background: "var(--accent-2)", animationDelay: "-6s" }} />
        <span style={{ width: "30vw", height: "30vw", left: "30%", bottom: "-15%", background: "var(--accent-3)", animationDelay: "-12s" }} />
      </div>

      <div className="h-canvas absolute inset-0">
        <HeroScene />
      </div>

      <div className="h-content container-x relative z-10 pointer-events-none pt-28 pb-24">
        <p className="h-fade label mb-6 flex items-center gap-3">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-3 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-3" />
          </span>
          Открыта для новых проектов и учеников
        </p>

        <h1 className="font-display font-bold uppercase leading-[0.9] tracking-[-0.04em] text-[clamp(2.1rem,8.6vw,9rem)]">
          <span className="h-line block overflow-hidden pb-[0.06em]">
            <span className="block">{profile.firstName}</span>
          </span>
          <span className="h-line block overflow-hidden pb-[0.06em]">
            <span className="block">
              <span className="text-gradient">{profile.lastName}</span>
            </span>
          </span>
        </h1>

        <p className="h-fade mt-8 max-w-xl font-display text-[clamp(1.1rem,2.2vw,1.75rem)] font-medium text-fg/90">
          <RoleScramble roles={profile.roles} />
        </p>
        <p className="h-fade mt-4 max-w-md font-serif text-xl italic text-muted md:text-2xl">{profile.tagline}</p>

        <div className="h-fade pointer-events-auto mt-10 flex flex-wrap gap-3">
          <MagneticButton
            onClick={() => scrollToTarget("#work")}
            className="bg-gradient-to-r from-accent via-accent-2 to-gold px-8 py-4 text-[#07060b]"
            cursor="Смотреть"
          >
            Мои работы
          </MagneticButton>
          <MagneticButton href={profile.phoneHref} className="glass px-8 py-4 hover:text-accent" cursor="Звонок">
            {profile.phone}
          </MagneticButton>
        </div>
      </div>

      <div className="h-fade container-x absolute inset-x-0 bottom-6 z-10 flex items-end justify-between">
        <button
          onClick={() => scrollToTarget("#about")}
          className="label flex items-center gap-3 hover:text-fg"
          aria-label="Прокрутить вниз"
        >
          <span className="relative block h-10 w-px overflow-hidden bg-line">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollLine_1.8s_ease-in-out_infinite] bg-fg" />
          </span>
          Scroll <ArrowDown className="h-3 w-3" />
        </button>
        <p className="label text-right">
          Бишкек · <Clock />
        </p>
      </div>
      <style>{`@keyframes scrollLine{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
}
