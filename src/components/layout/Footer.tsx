import { Link } from "@tanstack/react-router";
import { Scissors, Instagram, Phone, MapPin, Mail } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useCookieConsent } from "@/lib/cookie-consent";
import { LEGAL } from "@/lib/legal-config";

export function Footer() {
  const { t } = useI18n();
  const { reset } = useCookieConsent();
  return (
    <footer className="mt-32 border-t border-border/60 bg-onyx/60">
      <div className="container-luxe py-16 grid gap-12 md:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <Scissors className="h-5 w-5 text-gold" />
            <span className="font-display text-lg">
              <span className="text-gradient-gold italic">Maison</span>{" "}
              <span className="font-mono text-xs tracking-[0.2em] uppercase align-middle">Barber</span>
            </span>
          </Link>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
            {t("hero.sub")}
          </p>
        </div>
        <div>
          <h4 className="font-mono text-[11px] uppercase tracking-[0.25em] text-gold mb-4">Menu</h4>
          <ul className="space-y-2 text-sm text-foreground/70">
            <li><Link to="/services" className="hover:text-gold">{t("nav.services")}</Link></li>
            <li><Link to="/barbers" className="hover:text-gold">{t("nav.barbers")}</Link></li>
            <li><Link to="/book" className="hover:text-gold">{t("nav.book")}</Link></li>
            <li><Link to="/contact" className="hover:text-gold">{t("nav.contact")}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-mono text-[11px] uppercase tracking-[0.25em] text-gold mb-4">İletişim</h4>
          <ul className="space-y-2 text-sm text-foreground/70">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> {LEGAL.phone}</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> {LEGAL.email}</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Nişantaşı, İstanbul</li>
          </ul>
        </div>
        <div>
          <h4 className="font-mono text-[11px] uppercase tracking-[0.25em] text-gold mb-4">Sosyal</h4>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-foreground/70 hover:text-gold">
            <Instagram className="h-4 w-4" /> @maisonbarber
          </a>
        </div>
      </div>
      <div className="border-t border-border/40 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Maison Barber. Tüm hakları saklıdır.
        <span className="mx-2">·</span>
        <a href="/kvkk" className="underline underline-offset-2 hover:text-gold">KVKK Aydınlatma</a>
        <span className="mx-2">·</span>
        <a href="/gizlilik" className="underline underline-offset-2 hover:text-gold">Gizlilik</a>
        <span className="mx-2">·</span>
        <a href="/cerez" className="underline underline-offset-2 hover:text-gold">Çerez Politikası</a>
        <span className="mx-2">·</span>
        <button type="button" onClick={reset} className="underline underline-offset-2 hover:text-gold">
          Çerez Tercihleri
        </button>
      </div>
    </footer>
  );
}
