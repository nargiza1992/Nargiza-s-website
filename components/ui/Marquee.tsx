"use client";

import { useRef } from "react";
import {
  motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity, wrap,
} from "motion/react";

export default function Marquee({ items, baseVelocity = -3 }: { items: string[]; baseVelocity?: number }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-25, -50, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    let move = direction.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) direction.current = -1;
    else if (f > 0) direction.current = 1;
    move += direction.current * move * f;
    baseX.set(baseX.get() + move);
  });

  const row = items.map((t, i) => (
    <span key={i} className="flex items-center gap-8 pr-8">
      <span className={i % 2 ? "font-serif italic font-normal" : ""}>{t}</span>
      <span className="text-gradient">✦</span>
    </span>
  ));

  return (
    <div className="overflow-hidden whitespace-nowrap border-y border-line py-6" aria-hidden>
      <motion.div className="flex font-display text-[clamp(2rem,6vw,5rem)] font-bold uppercase" style={{ x }}>
        {row}{row}{row}{row}
      </motion.div>
    </div>
  );
}
