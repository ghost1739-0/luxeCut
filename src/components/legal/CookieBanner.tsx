import { useCookieConsent } from "@/lib/cookie-consent";

export function CookieBanner() {
  const { ready, consent, accept, reject } = useCookieConsent();
  if (!ready || consent !== null) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Çerez tercihleri"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-2xl rounded-2xl border border-border/60 bg-onyx/95 p-4 shadow-2xl backdrop-blur md:p-5"
    >
      <p className="text-sm leading-relaxed text-foreground/85">
        Sitemizde iletişim ve ana sayfadaki harita için Google Maps içeriği kullanılır. Kabul
        ederseniz harita yüklenir ve Google ile IP adresiniz gibi teknik bilgiler paylaşılır.
        Reddederseniz harita yüklenmez; site diğer tüm işlevleriyle çalışmaya devam eder.{" "}
        <a href="/cerez" className="text-gold underline underline-offset-2">Çerez Politikası</a>
      </p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={reject}
          className="rounded-full border border-border px-5 py-2.5 text-xs uppercase tracking-widest hover:border-gold hover:text-gold"
        >
          Reddet
        </button>
        <button
          type="button"
          onClick={accept}
          className="btn-gold rounded-full px-5 py-2.5 text-xs uppercase tracking-widest"
        >
          Kabul Et
        </button>
      </div>
    </div>
  );
}
