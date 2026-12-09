import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useContentItem, useContentRealtime, useSignedUrls } from "@/hooks/use-content";
import { categoryLabel, formatDate, formatSize, typeLabel } from "@/lib/content";
import { SignInPanel } from "@/components/content/SignInPanel";
import { Preview } from "@/components/content/Preview";
import { DeleteButton, DownloadButton, EditButton } from "@/components/content/ItemActions";

export const Route = createFileRoute("/content/$id")({
  head: () => ({ meta: [{ title: "Përmbajtja — Hoxhë Hekuran Helshani" }, { name: "robots", content: "noindex" }] }),
  component: Detail,
});

function Detail() {
  const { id } = Route.useParams();
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const q = useContentItem(id, user?.id);
  useContentRealtime(user?.id);
  const item = q.data;
  const urls = useSignedUrls(item ? [item.file_path] : []);

  return (
    <div className="mx-auto max-w-[1100px] px-6 py-12 md:px-[60px]">
      <Link to="/content" search={{ cat: "all", q: "", sort: "newest" }} className="mb-8 inline-flex items-center gap-2 text-[13px] text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Kthehu te përmbajtja
      </Link>
      {loading ? null : !user ? (
        <SignInPanel />
      ) : q.isPending ? (
        <div className="aspect-video animate-pulse rounded-[4px] bg-muted" />
      ) : !item ? (
        <p className="py-16 text-center text-muted-foreground">Ky skedar nuk ekziston më.</p>
      ) : (
        <div className="flex flex-col gap-8">
          <div>
            <p className="text-[12px] uppercase tracking-[0.12em] text-foreground/60">{categoryLabel(item.category)} · {typeLabel(item)} · {formatSize(item.size_bytes)} · {formatDate(item.created_at)}</p>
            <h1 className="mt-2 text-[40px] font-medium leading-tight tracking-[-0.03em]">{item.title}</h1>
            {item.description && <p className="mt-3 max-w-[700px] whitespace-pre-wrap text-[15px] leading-[1.8] text-foreground/75">{item.description}</p>}
            <div className="mt-5 flex flex-wrap gap-2">
              <DownloadButton item={item} />
              <EditButton key={item.updated_at} item={item} />
              <DeleteButton item={item} onDeleted={() => void navigate({ to: "/content", search: { cat: "all", q: "", sort: "newest" } })} />
            </div>
          </div>
          <Preview item={item} url={urls.data?.[item.file_path]} />
          <p className="text-[12px] text-muted-foreground">{item.file_name}</p>
        </div>
      )}
    </div>
  );
}
