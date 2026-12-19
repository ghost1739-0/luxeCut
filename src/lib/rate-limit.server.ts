import { createHash } from "node:crypto";
import { getRequestHeader } from "@tanstack/react-start/server";

/** İstemci IP'si (Vercel / Cloudflare / genel proxy başlıkları). */
export function getClientIp(): string {
  const xff = getRequestHeader("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return getRequestHeader("x-real-ip") ?? getRequestHeader("cf-connecting-ip") ?? "unknown";
}

/**
 * İstek geçerli bir admin oturumuyla mı geliyor? Bearer token sunucuda doğrulanır ve
 * user_roles tablosundan admin rolü kontrol edilir. Herhangi bir hata/eksiklikte false döner
 * (yani hız sınırı uygulanır), sınırı atlamak için sahte başlık yetmez.
 */
export async function isAdminRequest(): Promise<boolean> {
  try {
    const authHeader = getRequestHeader("authorization");
    if (!authHeader?.startsWith("Bearer ")) return false;
    const token = authHeader.slice(7).trim();
    if (token.split(".").length !== 3) return false;
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: userData, error } = await supabaseAdmin.auth.getUser(token);
    if (error || !userData?.user?.id) return false;
    const { data: role } = await supabaseAdmin
      .from("user_roles")
      .select("role")
      .eq("user_id", userData.user.id)
      .eq("role", "admin")
      .maybeSingle();
    return !!role;
  } catch {
    return false;
  }
}

function hashKey(raw: string): string {
  const salt = process.env.RATE_LIMIT_SALT ?? "maison-barber";
  return createHash("sha256").update(`${salt}:${raw}`).digest("hex");
}

/**
 * Basit, veritabanı tabanlı hız sınırı. Anahtar (IP / telefon) SHA-256 ile özetlenerek
 * saklanır. Limit aşılırsa Error fırlatır. Tablo yoksa ya da DB hata verirse (ör. migration
 * henüz çalışmadıysa) isteği engellemez, sadece uyarı basar.
 */
export async function enforceRateLimit(kind: string, rawKey: string, max: number, windowSeconds: number) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const table = () => supabaseAdmin.from("request_log" as never) as any;
  const key_hash = hashKey(rawKey);
  const since = new Date(Date.now() - windowSeconds * 1000).toISOString();
  try {
    const { count, error } = await table()
      .select("id", { count: "exact", head: true })
      .eq("kind", kind)
      .eq("key_hash", key_hash)
      .gte("created_at", since);
    if (error) throw error;
    if ((count ?? 0) >= max) {
      throw new RateLimitError("Çok fazla deneme yaptınız. Lütfen biraz sonra tekrar deneyin.");
    }
    const { error: insErr } = await table().insert({ kind, key_hash });
    if (insErr) throw insErr;
  } catch (e) {
    if (e instanceof RateLimitError) throw e;
    console.warn("[rate-limit] kontrol yapılamadı:", e instanceof Error ? e.message : "unknown");
  }
}

export class RateLimitError extends Error {}
