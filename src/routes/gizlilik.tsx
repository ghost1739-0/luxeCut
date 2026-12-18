import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, H2, P, UL, ControllerBlock } from "@/components/legal/LegalPage";
import { LEGAL } from "@/lib/legal-config";

export const Route = createFileRoute("/gizlilik")({
  head: () => ({
    meta: [
      { title: "Gizlilik Politikası — Maison Barber" },
      { name: "description", content: "Maison Barber web sitesinin gizlilik politikası." },
    ],
    links: [{ rel: "canonical", href: "/gizlilik" }],
  }),
  component: GizlilikPage,
});

function GizlilikPage() {
  return (
    <LegalPage title="Gizlilik Politikası">
      <section>
        <P>
          Bu politika, {LEGAL.brand} web sitesini kullanırken verilerinize nasıl yaklaştığımızı özetler. Kişisel verilerin
          işlenmesine ilişkin ayrıntılı bilgi için <a href="/kvkk" className="text-gold underline underline-offset-2">KVKK Aydınlatma Metni</a>'ne,
          çerez ve benzeri teknolojiler için <a href="/cerez" className="text-gold underline underline-offset-2">Çerez Politikası</a>'na bakınız.
        </P>
      </section>

      <section>
        <H2>Hangi verileri topluyoruz?</H2>
        <UL>
          <li>Randevu alırken: ad soyad, telefon numarası, randevu bilgileri ve isteğe bağlı not.</li>
          <li>İletişim formunu kullanırken: ad soyad, e-posta adresi, mesaj.</li>
          <li>Yorum bırakırken: ad, puan ve yorum metni.</li>
        </UL>
        <P>Bu verileri yalnızca randevu hizmetini yürütmek, sizinle iletişim kurmak ve yorumları yayımlamak için kullanırız.</P>
      </section>

      <section>
        <H2>Neleri yapmıyoruz?</H2>
        <UL>
          <li>Verilerinizi pazarlama amacıyla kullanmıyor ve satmıyoruz. Gönderdiğimiz mesajlar yalnızca randevunuzla ilgili onay, iptal ve hatırlatma bildirimleridir.</li>
          <li>Sitemizde analitik, reklam veya takip (Pixel, vb.) aracı kullanmıyoruz.</li>
        </UL>
      </section>

      <section>
        <H2>Üçüncü taraf hizmetler</H2>
        <P>
          Bildirimler Twilio/WhatsApp ile gönderilir; veriler Supabase ve Vercel altyapısında barındırılır; onay verirseniz
          Google Maps içeriği yüklenir. Bu hizmet sağlayıcılar kendi gizlilik politikalarına tabidir. Ayrıntılar için KVKK
          Aydınlatma Metni'ne bakınız.
        </P>
      </section>

      <section>
        <H2>Güvenlik</H2>
        <P>
          Verilerinizi yetkisiz erişime karşı korumak için erişim denetimi, şifreli bağlantı (HTTPS), yetkilendirme ve
          kötüye kullanım önleme (hız sınırı) gibi teknik ve idari tedbirler uyguluyoruz. Hiçbir sistem tamamen risksiz
          değildir; bir güvenlik sorunu fark ederseniz bize bildirmenizi rica ederiz.
        </P>
      </section>

      <section>
        <H2>Haklarınız ve iletişim</H2>
        <P>Verilerinize ilişkin taleplerinizi aşağıdaki bilgilerle bize iletebilirsiniz.</P>
        <ControllerBlock />
      </section>

      <section>
        <H2>Değişiklikler</H2>
        <P>Bu politikayı gerektiğinde güncelleriz; güncel sürüm her zaman bu sayfada yayımlanır.</P>
      </section>
    </LegalPage>
  );
}
