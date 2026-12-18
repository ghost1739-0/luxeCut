import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  message: z.string().trim().min(10).max(1000),
  // Honeypot: gerçek kullanıcılar görmez/doldurmaz, botlar doldurur.
  website: z.string().max(200).optional(),
});

// Herkese açık iletişim formu. Mesajı veritabanına kaydeder (saklama süresi: bkz. KVKK metni)
// ve işletme sahibine kısa bir WhatsApp bildirimi gönderir (mesaj içeriği/kişisel veri taşımaz).
export const submitContactMessage = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    if (data.website) {
      // Honeypot dolu: bot. Botu bilgilendirmemek için başarılıymış gibi dön.
      return { ok: true };
    }

    const { enforceRateLimit, getClientIp } = await import("./rate-limit.server");
    await enforceRateLimit("contact_ip", getClientIp(), 3, 60 * 60);

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await (supabaseAdmin.from("contact_messages" as never) as any).insert({
      name: data.name,
      email: data.email,
      message: data.message,
    });
    if (error) {
      console.error("[contact] kayıt başarısız:", error.message);
      throw new Error("Mesajınız gönderilemedi. Lütfen daha sonra tekrar deneyin.");
    }

    try {
      const owner = process.env.SHOP_OWNER_WHATSAPP;
      if (owner) {
        const { sendWhatsApp } = await import("./notifications.server");
        await sendWhatsApp(owner, "📩 İletişim formundan yeni mesaj geldi. Yönetim panelindeki Mesajlar sekmesinden okuyabilirsiniz.");
      }
    } catch (e) {
      console.warn("[contact] bildirim başarısız:", e instanceof Error ? e.message : "unknown error");
    }

    return { ok: true };
  });
