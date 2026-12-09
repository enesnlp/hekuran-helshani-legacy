import { useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { type ContentItem, type Category, safeFileName } from "@/lib/content";

const BUCKET = "content";
export const contentKey = (uid: string) => ["content", uid] as const;

export function useContentList(uid: string | undefined) {
  return useQuery({
    queryKey: contentKey(uid ?? "anon"),
    enabled: Boolean(uid),
    queryFn: async () => {
      const { data, error } = await supabase.from("content_items").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data satisfies ContentItem[];
    },
  });
}

export function useContentItem(id: string, uid: string | undefined) {
  return useQuery({
    queryKey: ["content-item", id],
    enabled: Boolean(uid),
    queryFn: async () => {
      const { data, error } = await supabase.from("content_items").select("*").eq("id", id).maybeSingle();
      if (error) throw error;
      return data;
    },
  });
}

export function useSignedUrls(paths: string[]) {
  return useQuery({
    queryKey: ["signed", paths],
    enabled: paths.length > 0,
    staleTime: 30 * 60 * 1000,
    queryFn: async () => {
      const { data, error } = await supabase.storage.from(BUCKET).createSignedUrls(paths, 3600);
      if (error) throw error;
      const map: Record<string, string> = {};
      for (const d of data) if (d.path && d.signedUrl) map[d.path] = d.signedUrl;
      return map;
    },
  });
}

export async function downloadUrl(path: string, fileName: string) {
  const { data, error } = await supabase.storage.from(BUCKET).createSignedUrl(path, 300, { download: fileName });
  if (error) throw error;
  return data.signedUrl;
}

export function useContentRealtime(uid: string | undefined) {
  const qc = useQueryClient();
  useEffect(() => {
    if (!uid) return;
    const refresh = () => {
      void qc.invalidateQueries({ queryKey: ["content"] });
      void qc.invalidateQueries({ queryKey: ["content-item"] });
    };
    const channel = supabase
      .channel(`content-${uid}-${Math.random().toString(36).slice(2)}`)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "content_items", filter: `owner_id=eq.${uid}` }, refresh)
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "content_items", filter: `owner_id=eq.${uid}` }, refresh)
      .on("postgres_changes", { event: "DELETE", schema: "public", table: "content_items" }, refresh)
      .subscribe();
    return () => {
      void supabase.removeChannel(channel);
    };
  }, [qc, uid]);
}

export type UploadInput = { file: File; title: string; description: string; category: Category; uid: string };

export function useUpload() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ file, title, description, category, uid }: UploadInput) => {
      const path = `${uid}/${crypto.randomUUID()}-${safeFileName(file.name)}`;
      const up = await supabase.storage.from(BUCKET).upload(path, file, { contentType: file.type || undefined });
      if (up.error) throw up.error;
      const { error } = await supabase.from("content_items").insert({
        owner_id: uid,
        title,
        description,
        category,
        file_path: path,
        file_name: file.name,
        mime_type: file.type || "application/octet-stream",
        size_bytes: file.size,
      });
      if (error) {
        await supabase.storage.from(BUCKET).remove([path]);
        throw error;
      }
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["content"] }),
  });
}

export function useUpdateItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (v: { id: string; title: string; description: string; category: Category }) => {
      const { error } = await supabase
        .from("content_items")
        .update({ title: v.title, description: v.description, category: v.category })
        .eq("id", v.id);
      if (error) throw error;
    },
    onSuccess: () => Promise.all([qc.invalidateQueries({ queryKey: ["content"] }), qc.invalidateQueries({ queryKey: ["content-item"] })]),
  });
}

export function useDeleteItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (item: Pick<ContentItem, "id" | "file_path">) => {
      const { error } = await supabase.from("content_items").delete().eq("id", item.id);
      if (error) throw error;
      await supabase.storage.from(BUCKET).remove([item.file_path]);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["content"] }),
  });
}
