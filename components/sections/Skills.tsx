"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { Clapperboard, Code2, Heart, Languages, Presentation, Sparkles } from "lucide-react";
import { skills, type Skill } from "@/lib/content";
import RevealText from "@/components/ui/RevealText";
import { cn } from "@/lib/utils";

const icons = {
  languages: Languages,
  presentation: Presentation,
  sparkles: Sparkles,
  code: Code2,
  clapperboard: Clapperboard,
  heart: Heart,
};

function BentoCard({ skill, index }: { skill: Skill; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(-500);
  const my = useMotionValue(-500);
  const rx = useSpring(0, { stiffness: 150, damping: 15 });
  const ry = useSpring(0, { stiffness: 150, damping: 15 });
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mx}px ${my}px, color-mix(in srgb, var(--accent) 22%, transparent), transparent 70%)`;
  const Icon = icons[skill.icon];

  const onMove = (e: React.PointerEvent) => {
    if (!ref.current || e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    mx.set(x);
    my.set(y);
    ry.set((x / r.width - 0.5) * 8);
    rx.set(-(y / r.height - 0.5) * 8);
  };
  const reset = () => { rx.set(0); ry.set(0); mx.set(-500); my.set(-500); };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={cn(
        "glass group relative overflow-hidden rounded-[1.75rem] p-7 md:p-8",
        skill.size === "lg" && "md:col-span-2 md:row-span-2",
        skill.size === "md" && "md:col-span-2",
      )}
    >
      <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: spotlight }} />
      {skill.size === "lg" && <div aria-hidden className="ornament absolute -right-10 -top-10 h-64 w-64 rounded-full opacity-40" />}
      <div className="relative flex h-full flex-col">
        <span className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/30 to-accent-2/30 text-fg">
          <Icon className="h-5 w-5" />
        </span>
        <h3 className={cn("font-display font-bold tracking-tight", skill.size === "lg" ? "text-3xl md:text-5xl" : "text-xl md:text-2xl")}>
          {skill.title}
        </h3>
        <p className={cn("mt-3 text-muted", skill.size === "lg" && "md:text-lg max-w-md")}>{skill.text}</p>
        <ul className="mt-auto flex flex-wrap gap-2 pt-6">
          {skill.tags.map((t) => (
            <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted transition-colors group-hover:border-accent/40 group-hover:text-fg">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-y relative">
      <div className="container-x">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="label mb-6">02 — Навыки</p>
            <RevealText as="h2" className="font-display text-[clamp(2.25rem,6vw,5.5rem)] font-bold leading-none tracking-tight">
              Что я <span className="font-serif font-normal italic text-gradient">умею</span>
            </RevealText>
          </div>
          <p className="max-w-sm text-muted">Педагогика, методика и современные технологии — в одном человеке.</p>
        </div>
        <div className="grid auto-rows-[minmax(220px,auto)] gap-4 md:grid-cols-4" style={{ perspective: 1200 }}>
          {skills.map((s, i) => (
            <BentoCard key={s.title} skill={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
