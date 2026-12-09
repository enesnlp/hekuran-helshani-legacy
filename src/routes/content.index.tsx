import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Search, LogIn } from "lucide-react";
import { useEffect, useState } from "react";
import { z } from "zod";
import { useAuth } from "@/hooks/use-auth";
import { listPublicContent } from "@/lib/public-content.functions";
import { categories, categoryLabel, filterAndSort, formatDate, formatSize, typeLabel, type SortKey } from "@/lib/content";
import { SignInPanel } from "@/components/content/SignInPanel";
import { UploadDialog } from "@/components/content/UploadDialog";
import { Thumb } from "@/components/content/Thumb";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const searchSchema = z.object({
  cat: z.string().default("all").catch("all"),
  q: z.string().default("").catch(""),
  sort: z.string().default("newest").catch("newest"),
});

export const Route = createFileRoute("/content/")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Përmbajtja — Hoxhë Hekuran Helshani" },
      { name: "description", content: "Shiko dokumentet, fotot dhe videot e publikuara." },
      { property: "og:title", content: "Përmbajtja — Hoxhë Hekuran Helshani" },
      { property: "og:description", content: "Shiko dokumentet, fotot dhe videot e publikuara." },
    ],
  }),
  component: ContentPage,
});

const sorts: { id: SortKey; label: string }[] = [
  { id: "newest", label: "Më të rejat" },
  { id: "oldest", label: "Më të vjetrat" },
  { id: "alpha", label: "A–Z" },
];

const contentCategories = categories.filter((category) => category.id !== "book");

function ContentPage() {
  const { user, loading } = useAuth();
  const [signInOpen, setSignInOpen] = useState(false);
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const list = useQuery({
    queryKey: ["public-content"],
    queryFn: () => listPublicContent(),
    refetchInterval: 30_000,
    refetchOnWindowFocus: true,
  });
  useEffect(() => {
    if (user) setSignInOpen(false);
  }, [user]);

  // Book-category uploads belong exclusively in Biblioteka, not the general content feed.
  const items = (list.data ?? []).filter((item) => item.category !== "book");
  const sort: SortKey = sorts.some((entry) => entry.id === search.sort) ? (search.sort as SortKey) : "newest";
  const shown = filterAndSort(items, search.cat, search.q, sort);
  const set = (patch: Partial<typeof search>) => void navigate({ to: ".", search: (previous) => ({ ...previous, ...patch }), replace: true });

  return (
    <div className="mx-auto max-w-[1280px] px-6 md:px-[60px]">
      <div className="pt-[95px] text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">Arkivi i përmbajtjes</p>
        <h1 className="mt-3 text-[56px] font-medium leading-none tracking-[-0.05em] md:text-[96px]">Përmbajtja</h1>
        <p className="mx-auto mt-6 max-w-[480px] text-[15px] leading-[1.8] text-foreground/70">
          Shfleto dokumentet, fotot, videot dhe tekstet e publikuara. Librat gjenden te Biblioteka.
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-3 border-b border-border pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap rounded-[6px] border border-border p-[3px]">
          {contentCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => set({ cat: category.id })}
              className={`rounded-[4px] px-3.5 py-2.5 text-[13px] ${search.cat === category.id ? "bg-popover text-foreground shadow-xs" : "text-muted-foreground"}`}
            >
              {category.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-2 rounded-[5px] border border-border bg-popover px-3 py-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input aria-label="Kërko" placeholder="Kërko…" value={search.q} onChange={(event) => set({ q: event.target.value })} className="w-40 bg-transparent text-[13px] outline-hidden" />
          </label>
          <select aria-label="Rendit" value={sort} onChange={(event) => set({ sort: event.target.value })} className="rounded-[5px] border border-border bg-popover px-3 py-2.5 text-[13px]">
            {sorts.map((entry) => <option key={entry.id} value={entry.id}>{entry.label}</option>)}
          </select>
          {!loading && user ? (
            <UploadDialog uid={user.id} />
          ) : !loading ? (
            <Dialog open={signInOpen} onOpenChange={setSignInOpen}>
              <DialogTrigger asChild>
                <button type="button" className="inline-flex items-center gap-2 rounded-[5px] bg-primary px-4 py-2.5 text-[13px] font-semibold text-primary-foreground">
                  <LogIn className="h-4 w-4" /> Hyr për të ngarkuar
                </button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle>Hyr për të ngarkuar përmbajtje</DialogTitle></DialogHeader>
                <SignInPanel />
              </DialogContent>
            </Dialog>
          ) : null}
        </div>
      </div>

      <div className="pt-3 text-right text-[12px] text-muted-foreground">{shown.length} skedarë</div>
      {list.isPending ? (
        <div className="grid gap-8 py-8 sm:grid-cols-2 lg:grid-cols-4">{[0, 1, 2, 3].map((index) => <div key={index} className="aspect-[4/5] animate-pulse rounded-[4px] bg-muted" />)}</div>
      ) : list.isError ? (
        <div className="py-16 text-center text-red-700">Përmbajtja nuk u hap. <button type="button" className="underline" onClick={() => void list.refetch()}>Provo përsëri</button></div>
      ) : shown.length === 0 ? (
        <div className="py-20 text-center text-[15px] text-muted-foreground">{items.length === 0 ? "Nuk ka ende përmbajtje të publikuar." : "Asnjë rezultat."}</div>
      ) : (
        <div className="grid gap-x-8 gap-y-12 pt-6 pb-16 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((item) => (
            <Link key={item.id} to="/content/$id" params={{ id: item.id }} className="group flex flex-col">
              <div className="aspect-[4/5] overflow-hidden rounded-[4px] border border-border bg-muted transition group-hover:shadow-md">
                <Thumb item={item} url={item.preview_url ?? undefined} />
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-foreground/60">
                <span>{categoryLabel(item.category)} · {typeLabel(item)}</span>
                <span>{formatSize(item.size_bytes)}</span>
              </div>
              <h2 className="mt-1.5 truncate text-[19px] font-medium tracking-[-0.02em]">{item.title}</h2>
              <p className="text-[13px] text-muted-foreground">{formatDate(item.created_at)}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
