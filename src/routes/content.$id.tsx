import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowLeft, Download, BookOpen, Check, X, Play, Eye } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/use-auth";
import { getPublicContentDownload, getPublicContentItem } from "@/lib/public-content.functions";
import { categoryLabel, fileKind, formatSize, typeLabel } from "@/lib/content";
import { Preview } from "@/components/content/Preview";
import { DeleteButton, EditButton } from "@/components/content/ItemActions";

export const Route = createFileRoute("/content/$id")({
  head: () => ({ meta: [{ title: "Përmbajtja — Hoxhë Hekuran Helshani" }] }),
  component: Detail,
});

function Detail() {
  const { id } = Route.useParams();
  const { user } = useAuth();
  const [reading, setReading] = useState(false);
  const query = useQuery({
    queryKey: ["public-content-item", id],
    queryFn: () => getPublicContentItem({ data: id }),
  });
  const item = query.data;
  const isOwner = Boolean(user && item && user.id === item.owner_id);
  const kind = item ? fileKind(item) : "file";

  const openLabel = kind === "video" ? "Shiko videon"
    : kind === "image" ? "Shiko foton"
    : kind === "text" ? "Lexo tekstin"
    : kind === "word" ? "Hap dokumentin"
    : "Lexo skedarin";

  const actionIcon = kind === "video" ? Play : kind === "image" ? Eye : BookOpen;
  const notice = kind === "video"
    ? "Falas. Mund ta shikosh dhe shkarkosh."
    : kind === "image"
      ? "Falas. Mund ta shikosh dhe shkarkosh."
      : kind === "text"
        ? "Falas. Mund ta lexosh dhe shkarkosh."
        : "Falas. Mund ta hapësh dhe shkarkosh.";

  async function download() {
    try {
      const url = await getPublicContentDownload({ data: id });
      window.location.assign(url);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Shkarkimi dështoi.");
    }
  }

  if (query.isPending) {
    return <div className="mx-auto max-w-[1280px] px-6 py-16 md:px-[60px]"><div className="aspect-[16/7] animate-pulse rounded-[4px] bg-muted" /></div>;
  }
  if (query.isError) {
    return <div className="py-16 text-center text-red-700">Nuk mund të hapet ky skedar. <button type="button" className="underline" onClick={() => void query.refetch()}>Provo përsëri</button></div>;
  }
  if (!item) {
    return <p className="py-16 text-center text-muted-foreground">Ky skedar nuk ekziston më.</p>;
  }

  if (reading && item.preview_url) {
    const itemKind = fileKind(item);
    const ActionIcon = itemKind === "video" ? Play : itemKind === "image" ? Eye : BookOpen;
    return (
      <div className="fixed inset-0 z-50 flex flex-col bg-[#eee8dc] text-[#292823]">
        <header className="flex min-h-[76px] items-center justify-between gap-4 border-b border-[#d9d1c3] bg-[#f8f5ed] px-5 py-3 md:px-10">
          <div className="flex min-w-0 items-center gap-5">
            <button type="button" onClick={() => setReading(false)} aria-label="Mbyll pamjen" className="shrink-0 rounded-full p-2 hover:bg-black/5">
              <ArrowLeft className="h-6 w-6" />
            </button>
            <div className="min-w-0">
              <h1 className="truncate text-[17px] font-medium md:text-[21px]">{item.title}</h1>
              <p className="truncate text-[13px] text-[#77736b]">{item.file_name}</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <button type="button" onClick={() => void download()} className="inline-flex items-center gap-2 rounded-[5px] px-3 py-2 text-[14px] hover:bg-black/5">
              <Download className="h-5 w-5" /> <span className="hidden sm:inline">Shkarko {typeLabel(item)}</span>
            </button>
            <button type="button" onClick={() => setReading(false)} aria-label="Mbyll pamjen" className="rounded-full p-2 hover:bg-black/5">
              <X className="h-5 w-5" />
            </button>
          </div>
        </header>
        <main className="min-h-0 flex-1 overflow-auto">
          {itemKind === "pdf" ? (
            <iframe title={`Lexo ${item.title}`} src={`${item.preview_url}#toolbar=1&navpanes=0&view=FitH`} className="h-full min-h-[calc(100vh-76px)] w-full border-0" />
          ) : (
            <div className="mx-auto flex min-h-full max-w-[1100px] items-start justify-center p-4 md:p-8">
              <div className="w-full overflow-hidden rounded-[3px] bg-white shadow-sm">
                <Preview item={item} url={item.preview_url} />
              </div>
            </div>
          )}
        </main>
      </div>
    );
  }

  const OpenIcon = actionIcon;

  return (
    <div className="min-h-[calc(100vh-75px)] bg-background">
      <div className="mx-auto max-w-[1280px] px-6 md:px-[60px]">
        <Link to="/content" search={{ cat: "all", q: "", sort: "newest" }} className="mt-8 inline-flex items-center gap-2 text-[13px] text-muted-foreground transition hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Kthehu te përmbajtja
        </Link>
        <div className="grid items-start gap-10 pt-12 pb-14 md:grid-cols-2 md:gap-[96px]">
          <div className="mx-auto w-full max-w-[520px]">
            <div className="aspect-[4/5] overflow-hidden rounded-[3px] border border-border bg-muted">
              <Preview item={item} url={item.preview_url ?? undefined} />
            </div>
          </div>
          <div className="max-w-[520px] md:pt-10">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-gold-dark">{categoryLabel(item.category)} · {typeLabel(item)}</p>
            <h1 className="mt-5 text-[48px] font-medium leading-[1] tracking-[-0.045em] md:text-[72px]">{item.title}</h1>
            {item.description && <p className="mt-5 text-[15px] leading-[1.75] text-foreground/70">{item.description}</p>}
            <div className="mt-7 flex flex-wrap gap-3">
              {item.preview_url && (
                <button type="button" onClick={() => setReading(true)} className="inline-flex items-center gap-2 rounded-[5px] bg-ink px-5 py-3 text-[14px] font-semibold text-ink-foreground">
                  <OpenIcon className="h-4 w-4" /> {openLabel}
                </button>
              )}
              <button type="button" onClick={() => void download()} className="inline-flex items-center gap-2 rounded-[5px] border border-border bg-popover px-5 py-3 text-[14px] font-semibold">
                <Download className="h-4 w-4" /> Shkarko {typeLabel(item)}
              </button>
            </div>
            <p className="mt-6 flex items-center gap-2 text-[13px] text-foreground/70"><Check className="h-4 w-4 text-gold-dark" /> {notice}</p>
            <div className="mt-8 grid grid-cols-3 border-y border-border py-6">
              <div><p className="text-[12px] text-muted-foreground">Formati</p><p className="mt-2 text-[15px] font-medium">{typeLabel(item)}</p></div>
              <div className="border-l border-border pl-6"><p className="text-[12px] text-muted-foreground">Kategoria</p><p className="mt-2 text-[15px] font-medium">{categoryLabel(item.category)}</p></div>
              <div className="border-l border-border pl-6"><p className="text-[12px] text-muted-foreground">Madhësia</p><p className="mt-2 text-[15px] font-medium">{formatSize(item.size_bytes)}</p></div>
            </div>
            {item.description && <p className="mt-8 whitespace-pre-wrap text-[15px] leading-[1.8] text-foreground/75">{item.description}</p>}
            {isOwner && <div className="mt-8 flex flex-wrap gap-2"><EditButton key={item.updated_at} item={item} /><DeleteButton item={item} /></div>}
          </div>
        </div>
      </div>
    </div>
  );
}
