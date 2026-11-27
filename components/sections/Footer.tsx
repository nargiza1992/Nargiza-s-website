"use client";

import { ArrowUp } from "lucide-react";
import { profile } from "@/lib/content";
import { scrollToTarget } from "@/components/providers/SmoothScroll";
import Clock from "@/components/ui/Clock";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line pt-16">
      <div className="container-x flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <p className="label">Связь</p>
          <a href={profile.phoneHref} className="block font-display text-xl font-semibold hover:text-accent">{profile.phone}</a>
          <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="block text-muted hover:text-fg">WhatsApp</a>
          <a href={profile.telegram} target="_blank" rel="noopener noreferrer" className="block text-muted hover:text-fg">Telegram</a>
        </div>
        <div className="space-y-2">
          <p className="label">Локальное время</p>
          <p className="font-mono text-muted">Бишкек · <Clock /></p>
        </div>
        <button
          onClick={() => scrollToTarget(0)}
          className="glass flex h-14 w-14 items-center justify-center rounded-full transition-transform hover:-translate-y-1"
          aria-label="Наверх"
          data-cursor="Наверх"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      </div>
      <div className="container-x mt-10 flex justify-between text-sm text-muted">
        <span>© 2026 {profile.fullName}</span>
        <span className="hidden sm:inline">Сделано с любовью и ИИ ✦</span>
      </div>
      <p
        aria-hidden
        className="text-gradient pointer-events-none mt-6 select-none text-center font-display font-bold uppercase leading-[0.75] tracking-[-0.05em] text-[clamp(4rem,17vw,20rem)] translate-y-[18%]"
      >
        Nargiza
      </p>
    </footer>
  );
}
