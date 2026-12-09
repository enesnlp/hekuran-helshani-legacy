import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Download } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/use-auth";
import { getPublicContentDownload, getPublicContentItem } from "@/lib/public-content.functions";
import { categoryLabel, formatDate, formatSize, typeLabel } from "@/lib/content";
import { Preview } from "@/components/content/Preview";
import { DeleteButton, EditButton } from "@/components/content/ItemActions";

export const Route = createFileRoute("/content/$id")({
  head: () => ({ meta: [{ title: "Përmbajtja — Hoxhë Hekuran Helshani" }] }),
  component: Detail,
});

function Detail() {
  const { id } = Route.useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const query = useQuery({
    queryKey: ["public-content-item", id],
    queryFn: () => getPublicContentItem({ data: id }),
    refetchOnWindowFocus: true,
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
    <div className="mx-auto max-w-[1100px] px-6 py-12 md:px-[60px]">
      <Link to="/content" search={{ cat: "all", q: "", sort: "newest" }} className="mb-8 inline-flex items-center gap-2 text-[13px] text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Kthehu te përmbajtja
      </Link>
      {query.isPending ? (
        <div className="aspect-video animate-pulse rounded-[4px] bg-muted" />
      ) : query.isError ? (
        <div className="py-16 text-center text-red-700">Nuk mund të hapet ky skedar. <button type="button" className="underline" onClick={() => void query.refetch()}>Provo përsëri</button></div>
      ) : !item ? (
        <p className="py-16 text-center text-muted-foreground">Ky skedar nuk ekziston më.</p>
      ) : (
        <div className="flex flex-col gap-8">
          <div>
            <p className="text-[12px] uppercase tracking-[0.12em] text-foreground/60">
              {categoryLabel(item.category)} · {typeLabel(item)} · {formatSize(item.size_bytes)} · {formatDate(item.created_at)}
            </p>
            <h1 className="mt-2 text-[40px] font-medium leading-tight tracking-[-0.03em]">{item.title}</h1>
            {item.description && <p className="mt-3 max-w-[700px] whitespace-pre-wrap text-[15px] leading-[1.8] text-foreground/75">{item.description}</p>}
            <div className="mt-5 flex flex-wrap gap-2">
              <button type="button" className="flex items-center gap-1.5 rounded-[5px] border border-border px-3 py-2 text-[13px] hover:bg-muted" onClick={() => void download()}>
                <Download className="h-4 w-4" /> Shkarko
              </button>
              {isOwner && (
                <>
                  <EditButton key={item.updated_at} item={item} />
                  <DeleteButton item={item} onDeleted={() => void navigate({ to: "/content", search: { cat: "all", q: "", sort: "newest" } })} />
                </>
              )}
            </div>
          </div>
          <Preview item={item} url={item.preview_url ?? undefined} />
          <p className="text-[12px] text-muted-foreground">{item.file_name}</p>
        </div>
      )}
    </div>
  );
}
