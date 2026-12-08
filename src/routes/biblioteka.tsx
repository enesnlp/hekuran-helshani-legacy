import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { books } from "@/data/books";
import { BookCard } from "@/components/site/BookCard";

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
  const list = filter === "all" ? books : books.filter((b) => b.kind === filter);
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
        <span className="text-[12px] text-muted-foreground">{list.length} tituj</span>
      </div>
      <div className="grid gap-x-8 gap-y-16 pt-8 pb-16 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((b) => <BookCard key={b.id} book={b} />)}
      </div>
    </div>
  );
}
