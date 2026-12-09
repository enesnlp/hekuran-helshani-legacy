import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const listPublicContent = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: items, error } = await supabaseAdmin
    .from("content_items")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Could not load published content: ${error.message}`);
  if (items.length === 0) return [];

  const { data: signedUrls, error: storageError } = await supabaseAdmin.storage
    .from("content")
    .createSignedUrls(items.map((item) => item.file_path), 3600);
  if (storageError) throw new Error(`Could not prepare content previews: ${storageError.message}`);

  const urls = new Map(signedUrls.flatMap((entry) => entry.path && entry.signedUrl ? [[entry.path, entry.signedUrl] as const] : []));
  return items.map((item) => ({ ...item, preview_url: urls.get(item.file_path) ?? null }));
});

export const getPublicContentItem = createServerFn({ method: "GET" })
  .inputValidator(z.string().uuid())
  .handler(async ({ data: id }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: item, error } = await supabaseAdmin
      .from("content_items")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    if (error) throw new Error(`Could not load content: ${error.message}`);
    if (!item) return null;

    const { data, error: urlError } = await supabaseAdmin.storage
      .from("content")
      .createSignedUrl(item.file_path, 3600);
    if (urlError) throw new Error(`Could not prepare content preview: ${urlError.message}`);
    return { ...item, preview_url: data.signedUrl };
  });

export const getPublicContentDownload = createServerFn({ method: "GET" })
  .inputValidator(z.string().uuid())
  .handler(async ({ data: id }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: item, error } = await supabaseAdmin
      .from("content_items")
      .select("file_path,file_name")
      .eq("id", id)
      .maybeSingle();
    if (error) throw new Error(`Could not find content: ${error.message}`);
    if (!item) throw new Error("This file is no longer available.");

    const { data, error: urlError } = await supabaseAdmin.storage
      .from("content")
      .createSignedUrl(item.file_path, 300, { download: item.file_name });
    if (urlError) throw new Error(`Could not prepare download: ${urlError.message}`);
    return data.signedUrl;
  });
