"use client";

import { useEffect, useState } from "react";

const CHARS = "АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЭЮЯ#%&*+<>/";

/** Сменяет роли с эффектом «скрембла» символов. */
export default function RoleScramble({ roles }: { roles: string[] }) {
  const [text, setText] = useState(roles[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let index = 0;
    let frame = 0;
    let raf = 0;
    let timeout: ReturnType<typeof setTimeout>;

    const scrambleTo = (target: string) => {
      frame = 0;
      const total = 28;
      const step = () => {
        frame++;
        const progress = frame / total;
        const out = target
          .split("")
          .map((ch, i) => {
            if (ch === " ") return " ";
            if (i / target.length < progress) return ch;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("");
        setText(out);
        if (frame < total) raf = requestAnimationFrame(step);
        else timeout = setTimeout(next, 2400);
      };
      raf = requestAnimationFrame(step);
    };
    const next = () => {
      index = (index + 1) % roles.length;
      scrambleTo(roles[index]);
    };
    timeout = setTimeout(next, 2800);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timeout);
    };
  }, [roles]);

  return (
    <span aria-live="off">
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden>{text}</span>
    </span>
  );
}
