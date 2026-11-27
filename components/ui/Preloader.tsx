"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { PRELOADER_DONE } from "@/lib/utils";

const NAME = "НАРГИЗА";

function finish() {
  (window as unknown as { __preloaderDone?: boolean }).__preloaderDone = true;
  window.dispatchEvent(new Event(PRELOADER_DONE));
}

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("preloaded") === "1"; } catch {}
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (seen || reduced) {
      setVisible(false);
      finish();
      return;
    }

    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      const count = { v: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          try { sessionStorage.setItem("preloaded", "1"); } catch {}
          document.documentElement.style.overflow = "";
          (window as unknown as { __lenis?: { start(): void } }).__lenis?.start();
          setVisible(false);
        },
      });
      tl.from(".pl-letter", { yPercent: 110, duration: 1, ease: "expo.out", stagger: 0.06 }, 0)
        .to(count, {
          v: 100, duration: 2, ease: "power2.inOut",
          onUpdate: () => {
            if (counter.current) counter.current.textContent = String(Math.round(count.v)).padStart(3, "0");
          },
        }, 0)
        .to(".pl-bar", { scaleX: 1, duration: 2, ease: "power2.inOut" }, 0)
        .to(".pl-letter", { yPercent: -110, duration: 0.7, ease: "expo.in", stagger: 0.03 }, 2.1)
        .add(finish, 2.6)
        .to(root.current, { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "expo.inOut" }, 2.6);
    }, root);

    return () => ctx.revert();
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-[#07060b] text-[#f5f1ea]"
      style={{ clipPath: "inset(0 0 0% 0)" }}
      aria-hidden
    >
      <div className="flex overflow-hidden font-display text-[clamp(2.5rem,10vw,8rem)] font-bold leading-none tracking-tight">
        {NAME.split("").map((l, i) => (
          <span key={i} className="pl-letter inline-block">{l}</span>
        ))}
      </div>
      <div className="mt-10 flex w-[min(320px,70vw)] items-center gap-4">
        <div className="h-px flex-1 overflow-hidden bg-white/10">
          <div className="pl-bar h-full origin-left scale-x-0 bg-gradient-to-r from-[#c9a7ff] via-[#ff8fb1] to-[#e8c27a]" />
        </div>
        <span ref={counter} className="font-mono text-sm tabular-nums">000</span>
      </div>
    </div>
  );
}
