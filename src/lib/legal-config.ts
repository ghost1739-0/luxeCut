// Yasal sayfalarda (KVKK, Gizlilik, Çerez), footer'da ve iletişim sayfasında kullanılan
// işletme bilgileri tek yerden yönetilir.
//
// ⚠️ YAYINDAN ÖNCE DOLDURUN: köşeli parantezli değerler yer tutucudur.
export const LEGAL = {
  brand: "Maison Barber",
  /** Ticaret sicilindeki / vergi levhasındaki gerçek unvan. */
  companyTitle: "[Ticari unvan — doldurulacak]",
  address: "Nişantaşı Mah., Teşvikiye Cad. No:12, İstanbul",
  email: "info@maisonbarber.com",
  /** Varsa Kayıtlı Elektronik Posta (KEP) adresi; boşsa sayfada gösterilmez. */
  kep: "",
  phone: "+90 212 000 00 00",
  updatedAt: "19 Aralık 2026",
  /**
   * Barındırma bölgeleri (KVKK metninde gösterilir). Panelden kontrol edildi:
   *  - Supabase "Project region": eu-west-1 (İrlanda)
   *  - Vercel "Function Region": dub1 (Dublin, İrlanda)
   * Vercel bölgesini değiştirirseniz `functions` değerini buna göre güncelleyin.
   */
  hosting: { database: "İrlanda (Avrupa Birliği)", functions: "İrlanda (Avrupa Birliği)" },
  /** Otomatik imha işiyle (data-retention) aynı olmalı: bkz. RETENTION_* ortam değişkenleri. */
  retention: { appointmentMonths: 24, contactMonths: 12 },
} as const;
