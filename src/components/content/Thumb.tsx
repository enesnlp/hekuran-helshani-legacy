import { FileText, FileType, File as FileIcon, BookOpen, AlignLeft } from "lucide-react";
import { fileKind, typeLabel, type ContentItem } from "@/lib/content";

export function Thumb({ item, url }: { item: ContentItem; url: string | undefined }) {
  const kind = fileKind(item);
  if (url && kind === "image") return <img src={url} alt={item.title} loading="lazy" className="h-full w-full object-cover" />;
  if (url && kind === "video") return <video src={`${url}#t=0.5`} preload="metadata" muted className="h-full w-full object-cover" />;
  const Icon = item.category === "book" ? BookOpen : kind === "pdf" ? FileText : kind === "word" ? FileType : kind === "text" ? AlignLeft : FileIcon;
  const tone = kind === "pdf" ? "text-red-700" : kind === "word" ? "text-blue-700" : "text-gold-dark";
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-muted to-background">
      <Icon className={`h-14 w-14 ${tone}`} strokeWidth={1.2} />
      <span className="text-[11px] font-semibold tracking-[0.15em] text-muted-foreground">{typeLabel(item)}</span>
    </div>
  );
}
