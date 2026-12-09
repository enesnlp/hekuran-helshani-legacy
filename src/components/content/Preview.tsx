import { useQuery } from "@tanstack/react-query";
import { fileKind, type ContentItem } from "@/lib/content";
import { Thumb } from "./Thumb";

export function Preview({ item, url }: { item: ContentItem; url: string | undefined }) {
  const kind = fileKind(item);
  const text = useQuery({
    queryKey: ["text", item.file_path],
    enabled: kind === "text" && Boolean(url),
    queryFn: async () => (await fetch(url ?? "")).text(),
  });
  if (!url) return <div className="aspect-video animate-pulse rounded-[4px] bg-muted" />;
  if (kind === "image") return <img src={url} alt={item.title} className="mx-auto max-h-[75vh] rounded-[4px]" />;
  if (kind === "video") return <video src={url} controls className="w-full rounded-[4px] bg-black" />;
  if (kind === "pdf") return <iframe title={item.title} src={url} className="h-[80vh] w-full rounded-[4px] border border-border" />;
  if (kind === "word")
    return <iframe title={item.title} src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(url)}`} className="h-[80vh] w-full rounded-[4px] border border-border" />;
  if (kind === "text")
    return <pre className="max-h-[75vh] overflow-auto whitespace-pre-wrap rounded-[4px] border border-border bg-popover p-6 text-[14px] leading-[1.7]">{text.data ?? "Duke hapur…"}</pre>;
  return <div className="aspect-video overflow-hidden rounded-[4px]"><Thumb item={item} url={url} /></div>;
}
