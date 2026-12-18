-- 1) İletişim formu mesajları (daha önce hiçbir yere kaydedilmiyordu)
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
GRANT ALL ON public.contact_messages TO service_role;
GRANT SELECT, DELETE ON public.contact_messages TO authenticated;
-- Anon hiçbir şey yapamaz: mesajlar sadece sunucu fonksiyonu (service_role) ile eklenir.
DROP POLICY IF EXISTS "contact_admin_read" ON public.contact_messages;
CREATE POLICY "contact_admin_read" ON public.contact_messages
  FOR SELECT TO authenticated USING (private.has_role(auth.uid(), 'admin'::public.app_role));
DROP POLICY IF EXISTS "contact_admin_delete" ON public.contact_messages;
CREATE POLICY "contact_admin_delete" ON public.contact_messages
  FOR DELETE TO authenticated USING (private.has_role(auth.uid(), 'admin'::public.app_role));

-- 2) Hız sınırı kayıtları. Anahtar (IP veya telefon) SHA-256 ile özetlenerek saklanır,
--    düz değer tutulmaz. Kayıtlar saklama işi tarafından kısa sürede silinir.
CREATE TABLE IF NOT EXISTS public.request_log (
  id BIGSERIAL PRIMARY KEY,
  kind TEXT NOT NULL,
  key_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_request_log_lookup ON public.request_log (kind, key_hash, created_at);
ALTER TABLE public.request_log ENABLE ROW LEVEL SECURITY;
GRANT ALL ON public.request_log TO service_role;
GRANT USAGE, SELECT ON SEQUENCE public.request_log_id_seq TO service_role;
-- Politika yok + anon/authenticated yetkisi yok: yalnızca service_role erişir.

-- 3) Saklama ve imha: süresi dolan kişisel verileri anonimleştirir / siler.
--    Randevu kaydı (tarih, tutar, usta) istatistik için kalır; kişiyi belirleyen alanlar silinir.
CREATE OR REPLACE FUNCTION public.purge_personal_data(
  appointment_months INT DEFAULT 24,
  contact_months INT DEFAULT 12
) RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  n_appts INT;
  n_contact INT;
  n_log INT;
BEGIN
  UPDATE public.appointments
     SET customer_name = 'Silindi',
         customer_phone = '-',
         customer_email = NULL,
         notes = NULL
   WHERE appointment_date < (CURRENT_DATE - make_interval(months => appointment_months))
     AND customer_name <> 'Silindi';
  GET DIAGNOSTICS n_appts = ROW_COUNT;

  DELETE FROM public.contact_messages
   WHERE created_at < now() - make_interval(months => contact_months);
  GET DIAGNOSTICS n_contact = ROW_COUNT;

  DELETE FROM public.request_log WHERE created_at < now() - interval '2 days';
  GET DIAGNOSTICS n_log = ROW_COUNT;

  RETURN jsonb_build_object('appointments_anonymized', n_appts, 'contact_deleted', n_contact, 'request_log_deleted', n_log);
END;
$$;
REVOKE ALL ON FUNCTION public.purge_personal_data(INT, INT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.purge_personal_data(INT, INT) TO service_role;
