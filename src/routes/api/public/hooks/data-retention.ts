import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@supabase/supabase-js";
import { isAuthorizedCron } from "@/lib/cron-auth.server";

// Günde bir kez cron ile çağrılır (CRON_SECRET ile). Saklama süresi dolan kişisel verileri
// anonimleştirir/siler. Süreler ortam değişkeniyle ayarlanabilir; varsayılanlar KVKK
// aydınlatma metnindeki sürelerle aynıdır:
//   RETENTION_APPOINTMENT_MONTHS (varsayılan 24), RETENTION_CONTACT_MONTHS (varsayılan 12)
export const Route = createFileRoute("/api/public/hooks/data-retention")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!isAuthorizedCron(request)) {
          return new Response("Unauthorized", { status: 401 });
        }
        const admin = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
          auth: { persistSession: false, autoRefreshToken: false },
        });
        const appointment_months = Number(process.env.RETENTION_APPOINTMENT_MONTHS ?? 24);
        const contact_months = Number(process.env.RETENTION_CONTACT_MONTHS ?? 12);
        const { data, error } = await (admin.rpc as any)("purge_personal_data", { appointment_months, contact_months });
        if (error) return Response.json({ error: error.message }, { status: 500 });
        return Response.json({ ok: true, ...(data ?? {}) });
      },
    },
  },
});
