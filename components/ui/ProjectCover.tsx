import type { Project } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Генеративная обложка проекта. Замените на реальное фото/видео, когда будут материалы. */
export default function ProjectCover({ project, className, big }: { project: Project; className?: string; big?: boolean }) {
  const [c1, c2, c3] = project.colors;
  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{
        background: `radial-gradient(circle at 20% 25%, ${c1}, transparent 55%), radial-gradient(circle at 85% 80%, ${c2}, transparent 55%), ${c3}`,
      }}
    >
      <div className="cover-blob absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl"
        style={{ background: `conic-gradient(from 0deg, ${c1}, ${c2}, ${c1})` }} />
      <div className="ornament absolute inset-0 opacity-20 mix-blend-overlay" />
      <span
        className={cn(
          "absolute inset-0 flex items-center justify-center font-display font-bold text-white/85 mix-blend-overlay",
          big ? "text-[clamp(8rem,25vw,22rem)]" : "text-[clamp(5rem,10vw,9rem)]",
        )}
      >
        {project.glyph}
      </span>
      <style>{`.cover-blob{animation:coverSpin 14s linear infinite}@keyframes coverSpin{to{transform:translate(-50%,-50%) rotate(360deg)}}`}</style>
    </div>
  );
}
