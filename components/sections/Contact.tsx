"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { AnimatePresence, motion } from "motion/react";
import { Check, Loader2, Mail, MessageCircle, Send } from "lucide-react";
import { profile } from "@/lib/content";
import { cn } from "@/lib/utils";
import MagneticButton from "@/components/ui/MagneticButton";
import PhoneLink from "@/components/ui/PhoneLink";

const topics = ["Уроки английского", "Тренинг для учителей", "Сайт", "AI-видео / мультфильм", "AI-фотосессия", "Другое"];

const schema = z.object({
  name: z.string().trim().min(2, "Введите имя"),
  contact: z.string().trim().min(5, "Укажите телефон, Telegram или email"),
  topic: z.string().min(1, "Выберите тему"),
  message: z.string().trim().max(2000).optional(),
});
type FormData = z.infer<typeof schema>;

function InteractiveHeading({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    ref.current.querySelectorAll<HTMLSpanElement>("[data-ch]").forEach((ch) => {
      const r = ch.getBoundingClientRect();
      const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      const w = Math.round(900 - Math.min(d / 250, 1) * 600);
      ch.style.fontVariationSettings = `"wght" ${w}`;
    });
  };
  const reset = () =>
    ref.current?.querySelectorAll<HTMLSpanElement>("[data-ch]").forEach((ch) => (ch.style.fontVariationSettings = `"wght" 600`));

  return (
    <h2
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      aria-label={text}
      className="font-display text-[clamp(2.5rem,8vw,8rem)] leading-[0.95] tracking-tight"
    >
      {text.split(" ").map((word, wi) => (
        <span key={wi} aria-hidden className="inline-block whitespace-nowrap">
          {word.split("").map((c, ci) => (
            <span key={ci} data-ch className="inline-block transition-[font-variation-settings] duration-300" style={{ fontVariationSettings: '"wght" 600' }}>
              {c}
            </span>
          ))}
          &nbsp;
        </span>
      ))}
    </h2>
  );
}

export default function Contact() {
  const [sent, setSent] = useState(false);
  const {
    register, handleSubmit, setValue, watch, reset, formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema), defaultValues: { topic: "" } });
  const topic = watch("topic");

  const onSubmit = async (data: FormData) => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setSent(true);
      reset();
      toast.success("Спасибо! Я скоро свяжусь с вами.");
    } catch {
      toast.error("Не получилось отправить. Позвоните мне: " + profile.phone);
    }
  };

  const field =
    "w-full rounded-2xl border border-line bg-glass px-5 py-4 text-fg placeholder:text-muted/70 outline-none transition-colors focus:border-accent";

  return (
    <section id="contact" className="section-y relative overflow-hidden">
      <div className="aurora">
        <span style={{ width: "40vw", height: "40vw", left: "-10%", bottom: "-10%", background: "var(--accent-2)" }} />
        <span style={{ width: "35vw", height: "35vw", right: "-10%", top: "10%", background: "var(--accent)", animationDelay: "-8s" }} />
      </div>
      <div className="container-x relative">
        <p className="label mb-6">05 — Контакты</p>
        <InteractiveHeading text="Давайте создадим что-то шикарное" />

        <div className="mt-16 grid gap-14 lg:grid-cols-2">
          <div>
            <p className="label mb-3">Телефон</p>
            <PhoneLink />
            <div className="mt-10 flex flex-wrap gap-3">
              <MagneticButton href={profile.whatsapp} external className="bg-[#25D366] text-[#07060b]" cursor="WhatsApp">
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </MagneticButton>
              <MagneticButton href={profile.telegram} external className="glass hover:text-accent" cursor="Telegram">
                <Send className="h-4 w-4" /> Telegram
              </MagneticButton>
              {profile.email && (
                <MagneticButton href={`mailto:${profile.email}`} className="glass hover:text-accent">
                  <Mail className="h-4 w-4" /> Email
                </MagneticButton>
              )}
            </div>
            <p className="mt-10 max-w-md text-muted">
              Уроки английского для детей и взрослых, тренинги для учителей, сайты и AI-контент для соцсетей — напишите,
              и обсудим вашу задачу.
            </p>
          </div>

          <div className="glass relative rounded-[2rem] p-6 md:p-10">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[420px] flex-col items-center justify-center text-center"
                >
                  <motion.span
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 12 }}
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-accent via-accent-2 to-gold text-[#07060b]"
                  >
                    <Check className="h-9 w-9" />
                  </motion.span>
                  <h3 className="mt-6 font-display text-3xl font-bold">Заявка отправлена!</h3>
                  <p className="mt-3 text-muted">Я свяжусь с вами в ближайшее время.</p>
                  <button onClick={() => setSent(false)} className="mt-8 text-sm text-accent underline underline-offset-4">
                    Отправить ещё одну
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5" exit={{ opacity: 0, y: -10 }}>
                  <div>
                    <label htmlFor="name" className="label mb-2 block">Имя</label>
                    <input id="name" {...register("name")} className={field} placeholder="Как к вам обращаться?" autoComplete="name" aria-invalid={!!errors.name} />
                    {errors.name && <p className="mt-2 text-sm text-accent-2">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label htmlFor="contact" className="label mb-2 block">Телефон / Telegram / Email</label>
                    <input id="contact" {...register("contact")} className={field} placeholder="+996 ..." aria-invalid={!!errors.contact} />
                    {errors.contact && <p className="mt-2 text-sm text-accent-2">{errors.contact.message}</p>}
                  </div>
                  <fieldset>
                    <legend className="label mb-3">Тема</legend>
                    <div className="flex flex-wrap gap-2">
                      {topics.map((t) => (
                        <button
                          type="button"
                          key={t}
                          onClick={() => setValue("topic", t, { shouldValidate: true })}
                          aria-pressed={topic === t}
                          className={cn(
                            "min-h-11 rounded-full border px-4 py-2 text-sm transition-all",
                            topic === t ? "border-transparent bg-fg text-bg" : "border-line text-muted hover:border-accent hover:text-fg",
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                    {errors.topic && <p className="mt-2 text-sm text-accent-2">{errors.topic.message}</p>}
                  </fieldset>
                  <div>
                    <label htmlFor="message" className="label mb-2 block">Сообщение</label>
                    <textarea id="message" rows={4} {...register("message")} className={cn(field, "resize-none")} placeholder="Расскажите о задаче (необязательно)" />
                  </div>
                  <MagneticButton
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-accent via-accent-2 to-gold px-8 py-4 text-base text-[#07060b] disabled:opacity-60"
                    strength={0.15}
                    wrapperClassName="block w-full"
                  >
                    {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
                    {isSubmitting ? "Отправка..." : "Отправить заявку"}
                  </MagneticButton>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
