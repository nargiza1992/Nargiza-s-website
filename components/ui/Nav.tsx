"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Menu, Moon, Sun, X } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { scrollToTarget } from "@/components/providers/SmoothScroll";

const links = [
  { href: "#about", label: "Обо мне" },
  { href: "#skills", label: "Навыки" },
  { href: "#work", label: "Работы" },
  { href: "#experience", label: "Опыт" },
  { href: "#contact", label: "Контакты" },
];

function toggleTheme() {
  const html = document.documentElement;
  const next = html.dataset.theme === "light" ? "dark" : "light";
  const apply = () => {
    html.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  };
  const doc = document as Document & { startViewTransition?: (cb: () => void) => void };
  if (doc.startViewTransition && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    doc.startViewTransition(apply);
  } else apply();
}

export default function Nav() {
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const isHome = pathname === "/";

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 200);
  });

  const go = (href: string) => (e: React.MouseEvent) => {
    if (!isHome) return;
    e.preventDefault();
    setOpen(false);
    scrollToTarget(href);
  };

  return (
    <>
      <motion.header
        animate={{ y: hidden && !open ? "-120%" : "0%" }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-x-0 top-0 z-50 pt-4"
      >
        <nav className="container-x" aria-label="Главная навигация">
          <div className="glass flex items-center justify-between rounded-full py-2 pl-5 pr-2">
            <Link href="/" className="group flex items-center gap-2 font-display text-lg font-bold" aria-label="На главную">
              <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-accent via-accent-2 to-gold text-[13px] text-[#07060b] transition-transform duration-500 group-hover:rotate-[360deg]">
                НИ
              </span>
            </Link>
            <ul className="hidden items-center gap-1 md:flex">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={isHome ? l.href : `/${l.href}`}
                    onClick={go(l.href)}
                    className="rounded-full px-4 py-2 text-sm text-muted transition-colors hover:text-fg"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                aria-label="Переключить тему"
                className="flex h-11 w-11 items-center justify-center rounded-full text-muted transition-colors hover:text-fg"
              >
                <Sun className="hidden h-4 w-4 [[data-theme=light]_&]:block" />
                <Moon className="h-4 w-4 [[data-theme=light]_&]:hidden" />
              </button>
              <div className="hidden sm:block">
                <MagneticButton
                  href={isHome ? "#contact" : "/#contact"}
                  onClick={undefined}
                  className="bg-fg text-bg hover:bg-accent hover:text-[#07060b]"
                >
                  Связаться
                </MagneticButton>
              </div>
              <button
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? "Закрыть меню" : "Открыть меню"}
                aria-expanded={open}
                className="flex h-11 w-11 items-center justify-center rounded-full md:hidden"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 90% 5%)" }}
            animate={{ clipPath: "circle(150% at 90% 5%)" }}
            exit={{ clipPath: "circle(0% at 90% 5%)" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-bg md:hidden"
          >
            <div className="aurora">
              <span style={{ width: 300, height: 300, left: "10%", top: "20%", background: "var(--accent)" }} />
              <span style={{ width: 260, height: 260, right: "5%", bottom: "15%", background: "var(--accent-2)" }} />
            </div>
            <ul className="container-x relative space-y-2">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 + i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a href={isHome ? l.href : `/${l.href}`} onClick={go(l.href)} className="font-display text-5xl font-bold">
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
