import { useState } from "react";
import { MapPin } from "lucide-react";
import { useCookieConsent } from "@/lib/cookie-consent";

const MAP_QUERY = "Nisantasi%20Istanbul";
const EMBED_SRC = `https://www.google.com/maps?q=${MAP_QUERY}&output=embed`;
const EXTERNAL_HREF = `https://www.google.com/maps?q=${MAP_QUERY}`;

/**
 * Google Maps iframe'i yalnızca kullanıcı çerez bandında "Kabul Et" dediyse yüklenir.
 * Reddedildiyse ya da henüz seçim yapılmadıysa, Google'a hiçbir istek gitmez; yerine
 * bir yer tutucu gösterilir. Kullanıcı isterse haritayı tek seferlik (kalıcı tercih
 * kaydetmeden) yükleyebilir.
 */
export function MapEmbed({ className = "" }: { className?: string }) {
  const { consent } = useCookieConsent();
  const [loadOnce, setLoadOnce] = useState(false);

  if (consent === "accepted" || loadOnce) {
    return <iframe title="Harita" className={`w-full h-full ${className}`} src={EMBED_SRC} />;
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-onyx/60 p-6 text-center">
      <MapPin className="h-6 w-6 text-gold" />
      <p className="max-w-xs text-sm text-muted-foreground">
        Harita Google Maps tarafından sunulur. Yüklendiğinde Google ile teknik bilgileriniz (IP
        adresi vb.) paylaşılır.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setLoadOnce(true)}
          className="btn-gold rounded-full px-4 py-2 text-xs uppercase tracking-widest"
        >
          Haritayı Yükle
        </button>
        <a
          href={EXTERNAL_HREF}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-border px-4 py-2 text-xs uppercase tracking-widest hover:border-gold hover:text-gold"
        >
          Google Maps'te Aç
        </a>
      </div>
    </div>
  );
}
