export const categories = [
  { id: "all", label: "Të gjitha" },
  { id: "book", label: "Libra" },
  { id: "document", label: "Dokumente" },
  { id: "photo", label: "Foto" },
  { id: "video", label: "Video" },
  { id: "text", label: "Tekst" },
] as const;

export type Category = Exclude<(typeof categories)[number]["id"], "all">;
export type SortKey = "newest" | "oldest" | "alpha";

export type ContentItem = {
  id: string;
  title: string;
  description: string;
  category: string;
  file_path: string;
  file_name: string;
  mime_type: string;
  size_bytes: number;
  created_at: string;
};

export const ACCEPT =
  ".pdf,.doc,.docx,.txt,.md,.rtf,.epub,image/*,video/*,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain";

export const MAX_BYTES = 50 * 1024 * 1024;

export function isCategory(v: string): v is Category {
  return categories.some((c) => c.id === v && c.id !== "all");
}

export function categoryLabel(id: string) {
  return categories.find((c) => c.id === id)?.label ?? id;
}

export function detectCategory(name: string, mime: string): Category {
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  if (mime.startsWith("image/")) return "photo";
  if (mime.startsWith("video/")) return "video";
  if (ext === "epub") return "book";
  if (mime.startsWith("text/") || ext === "txt" || ext === "md") return "text";
  return "document";
}

export function fileKind(item: Pick<ContentItem, "mime_type" | "file_name">) {
  const ext = item.file_name.split(".").pop()?.toLowerCase() ?? "";
  if (item.mime_type.startsWith("image/")) return "image";
  if (item.mime_type.startsWith("video/")) return "video";
  if (item.mime_type === "application/pdf" || ext === "pdf") return "pdf";
  if (ext === "doc" || ext === "docx" || item.mime_type.includes("word")) return "word";
  if (item.mime_type.startsWith("text/") || ext === "txt" || ext === "md") return "text";
  return "file";
}

export function typeLabel(item: Pick<ContentItem, "mime_type" | "file_name">) {
  const ext = item.file_name.split(".").pop()?.toUpperCase();
  return ext && ext !== item.file_name.toUpperCase() ? ext : "FILE";
}

export function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("sq-AL", { day: "numeric", month: "short", year: "numeric" });
}

export function filterAndSort(items: ContentItem[], cat: string, q: string, sort: SortKey) {
  const needle = q.trim().toLowerCase();
  const list = items.filter(
    (i) =>
      (cat === "all" || i.category === cat) &&
      (!needle || i.title.toLowerCase().includes(needle) || i.description.toLowerCase().includes(needle) || i.file_name.toLowerCase().includes(needle)),
  );
  if (sort === "alpha") return list.toSorted((a, b) => a.title.localeCompare(b.title, "sq"));
  const dir = sort === "oldest" ? 1 : -1;
  return list.toSorted((a, b) => dir * (Date.parse(a.created_at) - Date.parse(b.created_at)));
}

export function safeFileName(name: string) {
  return name.normalize("NFKD").replace(/[^\w.-]+/g, "_").slice(-120);
}
