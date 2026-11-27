import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[100svh] flex-col items-center justify-center text-center">
      <p className="font-display text-[clamp(6rem,20vw,14rem)] font-bold leading-none text-gradient">404</p>
      <p className="mt-4 text-muted">Такой страницы нет.</p>
      <Link href="/" className="mt-8 rounded-full bg-fg px-6 py-3 text-bg">На главную</Link>
    </section>
  );
}
