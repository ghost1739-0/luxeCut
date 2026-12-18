import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LEGAL } from "@/lib/legal-config";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <Header />
      <section className="pt-36 pb-16 container-luxe">
        <article className="mx-auto max-w-3xl">
          <h1 className="font-display text-4xl md:text-5xl">{title}</h1>
          <p className="mt-3 text-xs uppercase tracking-widest text-muted-foreground">
            Son güncelleme: {LEGAL.updatedAt}
          </p>
          <div className="mt-10 space-y-8 text-sm leading-relaxed text-foreground/85 md:text-base">{children}</div>
        </article>
      </section>
      <Footer />
    </div>
  );
}

export function H2({ children }: { children: ReactNode }) {
  return <h2 className="font-display text-2xl text-gold mb-3">{children}</h2>;
}

export function P({ children }: { children: ReactNode }) {
  return <p className="mt-3 first:mt-0">{children}</p>;
}

export function UL({ children }: { children: ReactNode }) {
  return <ul className="mt-3 list-disc space-y-1.5 pl-5">{children}</ul>;
}

export function ControllerBlock() {
  return (
    <ul className="mt-3 space-y-1.5">
      <li><strong>Unvan:</strong> {LEGAL.companyTitle} ({LEGAL.brand})</li>
      <li><strong>Adres:</strong> {LEGAL.address}</li>
      <li><strong>E-posta:</strong> {LEGAL.email}</li>
      {LEGAL.kep && <li><strong>KEP:</strong> {LEGAL.kep}</li>}
      <li><strong>Telefon:</strong> {LEGAL.phone}</li>
    </ul>
  );
}
