"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  strength?: number;
  cursor?: string;
  ariaLabel?: string;
  external?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  wrapperClassName?: string;
};

export default function MagneticButton({
  children, className, href, onClick, strength = 0.35, cursor, ariaLabel, external, type = "button", disabled, wrapperClassName,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.3 });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => { x.set(0); y.set(0); };

  const classes = cn(
    "relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-300 min-h-11",
    className,
  );

  const inner = href ? (
    <a
      href={href}
      className={classes}
      data-cursor={cursor}
      aria-label={ariaLabel}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  ) : (
    <button type={type} onClick={onClick} className={classes} data-cursor={cursor} aria-label={ariaLabel} disabled={disabled}>
      {children}
    </button>
  );

  return (
    <motion.div ref={ref} onPointerMove={onMove} onPointerLeave={reset} style={{ x: sx, y: sy }} className={cn("inline-block", wrapperClassName)}>
      {inner}
    </motion.div>
  );
}
