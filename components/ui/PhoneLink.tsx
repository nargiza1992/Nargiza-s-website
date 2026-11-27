"use client";

import { Copy } from "lucide-react";
import { toast } from "sonner";
import { profile } from "@/lib/content";
import { cn } from "@/lib/utils";

export default function PhoneLink({ className }: { className?: string }) {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.phone);
      toast.success("Номер скопирован");
    } catch {
      toast.error("Не удалось скопировать");
    }
  };
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <a
        href={profile.phoneHref}
        className="whitespace-nowrap font-display text-[clamp(1.6rem,3.6vw,3.25rem)] font-bold tracking-tight transition-colors hover:text-accent"
        data-cursor="Звонок"
      >
        {profile.phone}
      </a>
      <button
        onClick={copy}
        aria-label="Скопировать номер телефона"
        className="glass flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:text-accent"
      >
        <Copy className="h-4 w-4" />
      </button>
    </div>
  );
}
