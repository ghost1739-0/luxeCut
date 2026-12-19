import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, H2, P, UL, ControllerBlock } from "@/components/legal/LegalPage";
import { LEGAL } from "@/lib/legal-config";

export const Route = createFileRoute("/kvkk")({
  head: () => ({
    meta: [
      { title: "KVKK Aydınlatma Metni — Maison Barber" },
      { name: "description", content: "6698 sayılı KVKK kapsamında kişisel verilerinizin işlenmesine ilişkin aydınlatma metni." },
    ],
    links: [{ rel: "canonical", href: "/kvkk" }],
  }),
  component: KvkkPage,
});

function KvkkPage() {
  const { appointmentMonths, contactMonths } = LEGAL.retention;
  return (
    <LegalPage title="KVKK Aydınlatma Metni">
      <section>
        <P>
          6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") md. 10 uyarınca, kişisel verilerinizin hangi
          amaçlarla işlendiği, kimlere aktarıldığı ve haklarınız hakkında sizi bilgilendiriyoruz.
        </P>
      </section>

      <section>
        <H2>1. Veri sorumlusu</H2>
        <ControllerBlock />
      </section>

      <section>
        <H2>2. İşlenen veriler, amaçlar ve hukuki sebepler</H2>
        <UL>
          <li>
            <strong>Randevu:</strong> ad soyad, telefon numarası, randevu bilgileri (tarih, saat, usta, hizmet, tutar) ve
            varsa randevu notu. <em>Amaç:</em> randevunuzu oluşturmak ve yönetmek, onay/iptal/hatırlatma mesajlarını
            WhatsApp üzerinden iletmek. <em>Hukuki sebep:</em> KVKK md. 5/2-c (sözleşmenin kurulması ve ifası) ve md. 5/2-f
            (meşru menfaat; hizmetin düzenli yürütülmesi).
          </li>
          <li>
            <strong>İletişim formu:</strong> ad soyad, e-posta adresi ve mesaj içeriği. <em>Amaç:</em> mesajınıza yanıt
            vermek. <em>Hukuki sebep:</em> md. 5/2-f (meşru menfaat).
          </li>
          <li>
            <strong>Yorum:</strong> adınız, verdiğiniz puan, yorum metni ve seçtiğiniz usta/hizmet. Yorumunuz yönetici
            onayından sonra sitede herkese açık gösterilir. <em>Amaç:</em> müşteri değerlendirmelerini yayımlamak.
            <em> Hukuki sebep:</em> md. 5/2-f (meşru menfaat).
          </li>
          <li>
            <strong>İşlem güvenliği:</strong> IP adresiniz ve telefon numaranız, kötüye kullanımı (otomatik/sahte randevu,
            spam) önlemek için yalnızca geri döndürülemez özet (hash) halinde ve kısa süreyle tutulur. <em>Hukuki sebep:</em> md. 5/2-f
            ve md. 12 (veri güvenliği).
          </li>
        </UL>
        <P>
          <strong>Özel nitelikli veriler:</strong> Randevu notu ve yorum alanlarına sağlık durumu, alerji, din, siyasi
          görüş gibi özel nitelikli kişisel verilerinizi yazmamanızı rica ederiz. Bu alanlar bu tür verileri toplamak için
          tasarlanmamıştır.
        </P>
      </section>

      <section>
        <H2>3. Verilerin aktarıldığı taraflar</H2>
        <P>Verileriniz yukarıdaki amaçlarla, yalnızca gerekli olduğu ölçüde şu alıcı gruplarına aktarılır:</P>
        <UL>
          <li>
            <strong>Mesajlaşma hizmeti:</strong> WhatsApp bildirimleri Twilio Inc. (ABD) altyapısı ve WhatsApp aracılığıyla
            gönderilir; bu nedenle ad, telefon numarası ve randevu bilgileriniz yurt dışına aktarılır.
          </li>
          <li>
            <strong>Barındırma ve veritabanı:</strong> Veritabanı Supabase üzerinde {LEGAL.hosting.database} bölgesinde tutulur;
            web sitesinin sunucu işlevleri Vercel üzerinde {LEGAL.hosting.functions} bölgesinde çalışır. Bu nedenle verileriniz
            yurt dışındaki sunucularda işlenir ve saklanır.
          </li>
          <li>
            <strong>Harita:</strong> Çerez bandında onay verirseniz Google Maps içeriği yüklenir ve Google ile IP adresiniz gibi
            teknik bilgiler paylaşılır (bkz. Çerez Politikası).
          </li>
          <li>
            <strong>İşletme personeli:</strong> Randevunuzu yürüten usta ve yönetim çalışanları.
          </li>
          <li>
            <strong>Yetkili kurumlar:</strong> Yasal yükümlülük gereği talep halinde yetkili kamu kurum ve kuruluşları.
          </li>
        </UL>
        <P>Yurt dışına aktarımlar KVKK md. 9 hükümlerine uygun olarak yapılır.</P>
      </section>

      <section>
        <H2>4. Toplama yöntemi</H2>
        <P>
          Verileriniz, sitedeki randevu, iletişim ve yorum formları aracılığıyla elektronik ortamda, sizin tarafınızdan
          girilerek toplanır.
        </P>
      </section>

      <section>
        <H2>5. Saklama süreleri</H2>
        <UL>
          <li>Randevu kayıtları, randevu tarihinden {appointmentMonths} ay sonra anonimleştirilir (ad, telefon ve not silinir).</li>
          <li>İletişim formu mesajları {contactMonths} ay sonra silinir.</li>
          <li>Hız sınırı kayıtları (özetlenmiş) birkaç gün içinde silinir.</li>
          <li>Yorumlar yayında kaldığı sürece saklanır; silinmesini talep edebilirsiniz.</li>
        </UL>
      </section>

      <section>
        <H2>6. Haklarınız (KVKK md. 11)</H2>
        <P>Veri sorumlusuna başvurarak şunları talep edebilirsiniz:</P>
        <UL>
          <li>Kişisel verinizin işlenip işlenmediğini öğrenme,</li>
          <li>İşlenmişse buna ilişkin bilgi talep etme,</li>
          <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
          <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
          <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme,</li>
          <li>KVKK md. 7 kapsamında silinmesini veya yok edilmesini isteme ve bunun aktarılan üçüncü kişilere bildirilmesini isteme,</li>
          <li>İşlenen verilerin otomatik sistemlerle analiz edilmesi suretiyle aleyhinize bir sonuç doğmasına itiraz etme,</li>
          <li>Kanuna aykırı işleme nedeniyle zarara uğramanız halinde zararın giderilmesini talep etme.</li>
        </UL>
      </section>

      <section>
        <H2>7. Başvuru yolu</H2>
        <P>
          Taleplerinizi, kimliğinizi doğrulayacak bilgilerle birlikte yazılı olarak yukarıdaki adrese iletebilir
          {LEGAL.kep ? ", KEP adresimize" : ""} veya {LEGAL.email} adresine e-posta gönderebilirsiniz. Başvurunuz, niteliğine
          göre en geç otuz gün içinde sonuçlandırılır.
        </P>
      </section>
    </LegalPage>
  );
}
