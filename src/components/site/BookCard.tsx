import { toast } from "sonner";
import type { Book } from "@/data/books";

export function BookCard({ book }: { book: Book }) {
  const cta = book.kind === "pdf" ? "Lexo librin" : "Zbulo librin";
  return (
    <article className="flex flex-col">
      <div className="aspect-[298/312] overflow-hidden rounded-[3px] bg-muted">
        <img src={book.image} alt={book.title} loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="mt-4 flex items-center justify-between text-[12px]">
        <span className="font-semibold uppercase tracking-[0.12em] text-foreground/70">
          {book.kind === "pdf" ? "PDF falas" : "Botim fizik"}
        </span>
        <span className="text-muted-foreground">{book.meta}</span>
      </div>
      <h3 className="mt-2 text-[24px] font-medium leading-[1.2] tracking-[-0.02em]">{book.title}</h3>
      <p className="mt-1.5 text-[14px] text-muted-foreground">{book.subtitle}</p>
      <button
        type="button"
        onClick={() => toast(`${book.title}`, { description: book.kind === "pdf" ? "PDF do të hapet së shpejti." : "U shtua në shportë." })}
        className="mt-7 self-start border-b border-border pb-2 text-[14px] text-foreground/80 hover:border-foreground"
      >
        {cta}
      </button>
    </article>
  );
}
