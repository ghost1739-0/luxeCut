-- Yorum moderasyonu (KVKK/içerik güvenliği):
-- Daha önce yorumlar anında yayınlanıyordu (is_approved varsayılanı true ve anon
-- INSERT politikası WITH CHECK (true)). Artık yeni yorumlar onaysız (false) başlar,
-- admin panelinden onaylanınca yayınlanır. Mevcut yorumlar olduğu gibi kalır.

ALTER TABLE public.reviews ALTER COLUMN is_approved SET DEFAULT false;

-- Anon ve giriş yapmış kullanıcılar sadece onaysız yorum ekleyebilir; kendi yorumlarını
-- "onaylı" olarak işaretleyemez.
DROP POLICY IF EXISTS "rev_insert_anon" ON public.reviews;
CREATE POLICY "rev_insert_anon" ON public.reviews
  FOR INSERT TO anon
  WITH CHECK (is_approved = false);

DROP POLICY IF EXISTS "rev_insert_auth" ON public.reviews;
CREATE POLICY "rev_insert_auth" ON public.reviews
  FOR INSERT TO authenticated
  WITH CHECK (is_approved = false OR private.has_role(auth.uid(), 'admin'::public.app_role));
