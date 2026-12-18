import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

// Üçüncü taraf içerik (şu an yalnızca Google Maps) için çerez/izin tercihi.
// Tercih yalnızca bu tarayıcıda (localStorage) tutulur, sunucuya gönderilmez.
export type ConsentValue = "accepted" | "rejected";

const STORAGE_KEY = "maison-cookie-consent";

type ConsentContextType = {
  /** localStorage okunana kadar false — banner'ın SSR/hydration'da yanıp sönmesini önler. */
  ready: boolean;
  /** Kullanıcı henüz seçim yapmadıysa null. */
  consent: ConsentValue | null;
  accept: () => void;
  reject: () => void;
  /** Daha önce verilen tercihi siler ve banner'ı yeniden gösterir. */
  reset: () => void;
};

const ConsentContext = createContext<ConsentContextType | null>(null);

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [consent, setConsent] = useState<ConsentValue | null>(null);

  useEffect(() => {
    try {
      const v = window.localStorage.getItem(STORAGE_KEY);
      if (v === "accepted" || v === "rejected") setConsent(v);
    } catch {
      // localStorage kapalıysa (gizli mod vb.) tercih hatırlanmaz; banner her seferinde çıkar.
    }
    setReady(true);
  }, []);

  const persist = useCallback((v: ConsentValue | null) => {
    setConsent(v);
    try {
      if (v) window.localStorage.setItem(STORAGE_KEY, v);
      else window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* yoksay */
    }
  }, []);

  const value = useMemo<ConsentContextType>(
    () => ({
      ready,
      consent,
      accept: () => persist("accepted"),
      reject: () => persist("rejected"),
      reset: () => persist(null),
    }),
    [ready, consent, persist],
  );

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}

export function useCookieConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error("useCookieConsent must be used within CookieConsentProvider");
  return ctx;
}
