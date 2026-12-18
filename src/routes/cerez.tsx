import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, H2, P, UL } from "@/components/legal/LegalPage";

export const Route = createFileRoute("/cerez")({
  head: () => ({
    meta: [
      { title: "Çerez Politikası — Maison Barber" },
      { name: "description", content: "Maison Barber web sitesinde kullanılan çerezler ve benzeri teknolojiler." },
    ],
    links: [{ rel: "canonical", href: "/cerez" }],
  }),
  component: CerezPage,
});

function CerezPage() {
  return (
    <LegalPage title="Çerez Politikası">
      <section>
        <P>
          Bu sitede analitik, reklam veya takip amaçlı çerez kullanılmaz. Aşağıda, sitenin çalışması için tarayıcınızda
          saklanan veriler ve isteğe bağlı üçüncü taraf içerik listelenmiştir.
        </P>
      </section>

      <section>
        <H2>Sitenin çalışması için kullanılanlar (zorunlu/işlevsel)</H2>
        <UL>
          <li>
            <strong>Dil tercihi</strong> (tarayıcı yerel depolaması, anahtar: <code>lang</code>): seçtiğiniz site dilini hatırlar.
          </li>
          <li>
            <strong>Çerez tercihi</strong> (yerel depolama, anahtar: <code>maison-cookie-consent</code>): çerez bandındaki kabul/ret
            seçiminizi hatırlar. Yalnızca sizin tarayıcınızda tutulur.
          </li>
          <li>
            <strong>Oturum bilgisi</strong> (yerel depolama, Supabase): yalnızca yönetim paneline giriş yapan yetkililer için
            oluşturulur; ziyaretçiler için oluşturulmaz.
          </li>
          <li>
            <strong>Service worker ve önbellek:</strong> Yönetim panelinin telefona uygulama olarak yüklenebilmesi ve hızlı
            açılması için site bir service worker kaydeder; uygulama dosyaları (görsel, script, stil) tarayıcı önbelleğine
            alınabilir. Kişisel veri içermez.
          </li>
        </UL>
        <P>Bu kayıtlar sitenin istediğiniz hizmeti sunabilmesi için gereklidir; bu nedenle ayrıca onay istenmez.</P>
      </section>

      <section>
        <H2>İsteğe bağlı: Google Maps</H2>
        <P>
          İletişim sayfası ve ana sayfadaki harita Google Maps tarafından sunulur. Çerez bandında <strong>"Kabul Et"</strong> derseniz
          harita yüklenir; bu sırada Google ile IP adresiniz ve tarayıcı bilgileriniz gibi teknik veriler paylaşılır ve Google
          kendi çerezlerini kullanabilir. <strong>"Reddet"</strong> derseniz harita yüklenmez ve Google'a hiçbir istek gönderilmez; isterseniz haritayı
          tek seferlik yükleyebilir veya Google Maps'te açabilirsiniz. Google'ın veri işleme koşulları için Google Gizlilik
          Politikası'na bakınız.
        </P>
      </section>

      <section>
        <H2>Tercihinizi değiştirmek</H2>
        <P>
          Sayfanın en altındaki <strong>"Çerez Tercihleri"</strong> bağlantısına tıklayarak seçiminizi dilediğiniz zaman yeniden
          yapabilirsiniz. Tarayıcı ayarlarınızdan da site verilerini silebilirsiniz.
        </P>
      </section>
    </LegalPage>
  );
}
