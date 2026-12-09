CREATE TABLE public.content_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL DEFAULT auth.uid(),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT 'document' CHECK (category IN ('book','document','photo','video','text')),
  file_path text NOT NULL,
  file_name text NOT NULL,
  mime_type text NOT NULL DEFAULT 'application/octet-stream',
  size_bytes bigint NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.content_items TO authenticated;
GRANT ALL ON public.content_items TO service_role;
ALTER TABLE public.content_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own select" ON public.content_items FOR SELECT TO authenticated USING (owner_id = auth.uid());
CREATE POLICY "own insert" ON public.content_items FOR INSERT TO authenticated WITH CHECK (owner_id = auth.uid());
CREATE POLICY "own update" ON public.content_items FOR UPDATE TO authenticated USING (owner_id = auth.uid()) WITH CHECK (owner_id = auth.uid());
CREATE POLICY "own delete" ON public.content_items FOR DELETE TO authenticated USING (owner_id = auth.uid());
CREATE INDEX content_items_owner_idx ON public.content_items(owner_id, created_at DESC);
CREATE OR REPLACE FUNCTION public.content_items_touch() RETURNS trigger LANGUAGE plpgsql SET search_path = '' AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END $$;
CREATE TRIGGER content_items_touch BEFORE UPDATE ON public.content_items FOR EACH ROW EXECUTE FUNCTION public.content_items_touch();
ALTER PUBLICATION supabase_realtime ADD TABLE public.content_items;
CREATE POLICY "own files select" ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'content' AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY "own files insert" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'content' AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY "own files update" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'content' AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY "own files delete" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'content' AND (storage.foldername(name))[1] = auth.uid()::text);