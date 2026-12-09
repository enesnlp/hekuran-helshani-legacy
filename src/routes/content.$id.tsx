import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Download, BookOpen, Check } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/use-auth";
import { getPublicContentDownload, getPublicContentItem } from "@/lib/public-content.functions";
import { categoryLabel, formatSize, typeLabel } from "@/lib/content";
import { Preview } from "@/components/content/Preview";
import { DeleteButton, EditButton } from "@/components/content/ItemActions";

export const Route = createFileRoute("/content/$id")({
  head: () => ({ meta: [{ title: "Përmbajtja — Hoxhë Hekuran Helshani" }] }),
  component: Detail,
});

function Detail() {
  const { id } = Route.useParams();
  const { user } = useAuth();
  const query = useQuery({
    queryKey: ["public-content-item", id],
    queryFn: () => getPublicContentItem({ data: id }),
  });
  const item = query.data;
  const isOwner = Boolean(user && item && user.id === item.owner_id);

  async function download() {
    try {
      const url = await getPublicContentDownload({ data: id });
      window.location.assign(url);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Shkarkimi dështoi.");
    }
  }

  return (
    <div className="min-h-[calc(100vh-75px)] bg-background">
      <div className="mx-auto max-w-[1280px] px-6 md:px-[60px]">
        <Link
          to="/content"
          search={{ cat: "all", q: "", sort: "newest" }}
          className="mt-8 inline-flex items-center gap-2 text-[13px] text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Kthehu te përmbajtja
        </Link>

        {query.isPending ? (
          <div className="py-16"><div className="aspect-[16/7] animate-pulse rounded-[4px] bg-muted" /></div>
        ) : query.isError ? (
          <div className="py-16 text-center text-red-700">
            Nuk mund të hapet ky skedar. <button type="button" className="underline" onClick={() => void query.refetch()}>Provo përsëri</button>
          </div>
        ) : !item ? (
          <p className="py-16 text-center text-muted-foreground">Ky skedar nuk ekziston më.</p>
        ) : (
          <>
            <div className="grid items-start gap-10 pt-12 pb-14 md:grid-cols-2 md:gap-[96px]">
              <div className="mx-auto w-full max-w-[520px]">
                <div className="aspect-[4/5] overflow-hidden rounded-[3px] border border-border bg-muted">
                  <Preview item={item} url={item.preview_url ?? undefined} />
                </div>
              </div>

              <div className="max-w-[520px] md:pt-10">
                <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                  {categoryLabel(item.category)} · {typeLabel(item)}
                </p>
                <h1 className="mt-5 text-[48px] font-medium leading-[1] tracking-[-0.045em] md:text-[72px]">
                  {item.title}
                </h1>

                {item.description && (
                  <p className="mt-5 text-[15px] leading-[1.75] text-foreground/70">
                    {item.description}
                  </p>
                )}

                <div className="mt-7 flex flex-wrap gap-3">
                  {item.preview_url && (
                    <button
                      type="button"
                      onClick={() => void download()}
                      className="inline-flex items-center gap-2 rounded-[5px] bg-ink px-5 py-3 text-[14px] font-semibold text-ink-foreground"
                    >
                      <BookOpen className="h-4 w-4" /> Lexo skedarin
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => void download()}
                    className="inline-flex items-center gap-2 rounded-[5px] border border-border bg-popover px-5 py-3 text-[14px] font-semibold"
                  >
                    <Download className="h-4 w-4" /> Shkarko {typeLabel(item)}
                  </button>
                </div>

                <p className="mt-6 flex items-center gap-2 text-[13px] text-foreground/70">
                  <Check className="h-4 w-4 text-gold-dark" /> Falas. Mund ta lexosh dhe shkarkosh.
                </p>

                <div className="mt-8 grid grid-cols-3 border-y border-border py-6">
                  <div>
                    <p className="text-[12px] text-muted-foreground">Formati</p>
                    <p className="mt-2 text-[15px] font-medium">{typeLabel(item)}</p>
                  </div>
                  <div className="border-l border-border pl-6">
                    <p className="text-[12px] text-muted-foreground">Kategoria</p>
                    <p className="mt-2 text-[15px] font-medium">{categoryLabel(item.category)}</p>
                  </div>
                  <div className="border-l border-border pl-6">
                    <p className="text-[12px] text-muted-foreground">Madhësia</p>
                    <p className="mt-2 text-[15px] font-medium">{formatSize(item.size_bytes)}</p>
                  </div>
                </div>

                {item.description && (
                  <p className="mt-8 whitespace-pre-wrap text-[15px] leading-[1.8] text-foreground/75">
                    {item.description}
                  </p>
                )}

                {isOwner && (
                  <div className="mt-8 flex flex-wrap gap-2">
                    <EditButton key={item.updated_at} item={item} />
                    <DeleteButton item={item} />
                  </div>
                )}
              </div>
            </div>

            <div className="pb-16">
              <h2 className="mb-5 text-[28px] font-medium tracking-[-0.03em]">Pamja e plotë</h2>
              <div className="overflow-hidden rounded-[4px] border border-border bg-muted">
                <Preview item={item} url={item.preview_url ?? undefined} />
              </div>
              <p className="mt-3 text-[12px] text-muted-foreground">{item.file_name}</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
