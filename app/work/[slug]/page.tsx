import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/content";
import ProjectCover from "@/components/ui/ProjectCover";
import RevealText from "@/components/ui/RevealText";
import Footer from "@/components/sections/Footer";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  const meta = [
    ["Роль", p.role],
    ["Категория", p.category],
    ["Период", p.year],
    ["Теги", p.tags.join(" · ")],
  ];
  const blocks = [
    ["Задача", p.task],
    ["Процесс", p.process],
    ["Результат", p.result],
  ];

  return (
    <>
      <article className="pt-32">
        <div className="container-x">
          <Link href="/#work" className="label inline-flex items-center gap-2 hover:text-fg">
            <ArrowLeft className="h-3 w-3" /> Все работы
          </Link>
          <RevealText as="h1" type="words" className="mt-8 max-w-5xl font-display text-[clamp(2.5rem,7vw,7rem)] font-bold leading-[0.95] tracking-tight">
            {p.title}
          </RevealText>
          <p className="mt-6 max-w-2xl font-serif text-2xl italic text-muted">{p.summary}</p>
        </div>

        <div className="container-x mt-14">
          <ProjectCover project={p} big className="aspect-[16/9] w-full rounded-[2rem] border border-line" />
        </div>

        <div className="container-x mt-14 grid gap-6 border-b border-line pb-14 sm:grid-cols-2 lg:grid-cols-4">
          {meta.map(([k, v]) => (
            <div key={k}>
              <p className="label">{k}</p>
              <p className="mt-2 font-display font-semibold">{v}</p>
            </div>
          ))}
        </div>

        <div className="container-x section-y space-y-20">
          {blocks.map(([k, v], i) => (
            <section key={k} className="grid gap-6 lg:grid-cols-12">
              <p className="label lg:col-span-3">0{i + 1} — {k}</p>
              <RevealText as="p" className="text-[clamp(1.4rem,2.6vw,2.4rem)] leading-snug lg:col-span-9">
                {v}
              </RevealText>
            </section>
          ))}
          <p className="text-sm text-muted">
            [Сюда можно добавить фото, видео и отзывы по проекту — замените обложку на реальные материалы.]
          </p>
        </div>

        <Link href={`/work/${next.slug}`} className="group block border-t border-line" data-cursor="Далее">
          <div className="container-x flex flex-col gap-8 py-20 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="label">Следующий проект</p>
              <p className="mt-4 font-display text-[clamp(2rem,6vw,5.5rem)] font-bold leading-none tracking-tight transition-colors group-hover:text-accent">
                {next.title}
              </p>
            </div>
            <div className="relative h-40 w-full overflow-hidden rounded-2xl md:w-72">
              <ProjectCover project={next} className="h-full w-full transition-transform duration-700 group-hover:scale-110" />
              <ArrowUpRight className="absolute right-4 top-4 h-6 w-6 text-white" />
            </div>
          </div>
        </Link>
      </article>
      <Footer />
    </>
  );
}
