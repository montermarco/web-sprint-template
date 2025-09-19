import Link from "next/link";
import type { ReactNode } from "react";

export default function ServicesLayout({ children }: { children: ReactNode }) {
  return (
    <section className="min-h-dvh">
      <header className="border-b">
        <nav className="mx-auto flex max-w-6xl items-center gap-6 px-6 py-4">
          <Link href="/services" className="font-semibold">Servicios</Link>
          <div className="ml-auto flex gap-4">
            <Link href="/services/digital-twins" className="hover:underline">Digital Twins</Link>
            <Link href="/services/web" className="hover:underline">Web</Link>
            <Link href="/services/agentes" className="hover:underline">Agentes</Link>
            <Link href="/services/whatsapp" className="hover:underline">WhatsApp</Link>
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
    </section>
  );
}
