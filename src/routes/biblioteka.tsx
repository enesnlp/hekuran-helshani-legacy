import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { books } from "@/data/books";
import { BookCard } from "@/components/site/BookCard";
import { listPublicContent } from "@/lib/public-content.functions";

export const Route = createFileRoute("/biblioteka")({
  head: () => ({
    meta: [
      { title: "Biblioteka — Hoxhë Hekuran Helshani" },
      { name: "description", content: "Zbulo librat falas në PDF dhe botimet fizike të Hoxhë Hekuran Helshani." },
      { property: "og:title", content: "Biblioteka — Hoxhë Hekuran Helshani" },
      { property: "og:description", content: "Zbulo librat falas në PDF dhe botimet fizike të Hoxhë Hekuran Helshani." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Biblioteka,
});

const filters = [
  { id: "all", label: "Të gjithë" },
  { id: "pdf", label: "PDF falas" },
  { id: "fizik", label: "Libra fizikë" },
] as const;

function Biblioteka() {
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");
  const uploaded = useQuery({
    queryKey: ["public-content", "library"],
    queryFn: () => listPublicContent(),
  });

  const uploadedBooks = (uploaded.data ?? [])
    .filter((item) => item.category === "book")
    .map((item) => ({
      id: `upload-${item.id}`,
      title: item.title,
      subtitle: item.description || "Libër i publikuar",
      meta: item.size_bytes < 1024 * 1024
        ? `${Math.max(1, Math.round(item.size_bytes / 1024))} KB`
        : `${(item.size_bytes / 1024 / 1024).toFixed(1)} MB`,
      kind: "pdf" as const,
      image: item.mime_type.startsWith("image/") ? item.preview_url ?? "" : "",
      href: `/content/${item.id}`,
    }));

  const combined = [...uploadedBooks, ...books];
  const list = filter === "all" ? combined : combined.filter((book) => book.kind === filter);

  return (
    <div className="mx-auto max-w-[1280px] px-6 md:px-[60px]">
      <div className="pt-[95px] text-center">
        <h1 className="text-[64px] font-medium leading-none tracking-[-0.05em] md:text-[96px]">Biblioteka</h1>
        <p className="mx-auto mt-6 max-w-[380px] text-[15px] leading-[1.8] text-foreground/70">
          Zbulo librat falas në PDF dhe botimet fizike të Hoxhë Hekuran Helshani.
        </p>
      </div>
      <div className="mt-10 flex items-center justify-between border-b border-border pb-4">
        <div className="flex rounded-[6px] border border-border p-[3px]">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-[4px] px-4 py-2.5 text-[13px] ${filter === f.id ? "bg-popover text-foreground shadow-xs" : "text-muted-foreground"}`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <span className="text-[12px] text-muted-foreground">{uploaded.isPending ? "Duke hapur…" : `${list.length} tituj`}</span>
      </div>
      {uploaded.isError ? (
        <p className="py-16 text-center text-red-700">
          Librat e ngarkuar nuk u hapën. <button type="button" className="underline" onClick={() => void uploaded.refetch()}>Provo përsëri</button>
        </p>
      ) : (
        <div className="grid gap-x-8 gap-y-16 pt-8 pb-16 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((book) => <BookCard key={book.id} book={book} />)}
        </div>
      )}
    </div>
  );
}
