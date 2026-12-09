import { useState } from "react";
import { toast } from "sonner";
import { Upload } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ACCEPT, MAX_BYTES, categories, detectCategory, isCategory, type Category } from "@/lib/content";
import { useUpload } from "@/hooks/use-content";

export function UploadDialog({ uid }: { uid: string }) {
  const [open, setOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<Category>("document");
  const upload = useUpload();

  function pick(f: File | undefined) {
    if (!f) return;
    if (f.size > MAX_BYTES) {
      toast.error("Skedari është më i madh se 50 MB.");
      return;
    }
    setFile(f);
    setTitle(f.name.replace(/\.[^.]+$/, ""));
    setCategory(detectCategory(f.name, f.type));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;
    upload.mutate(
      { file, title: title.trim() || file.name, description, category, uid },
      {
        onSuccess: () => {
          toast.success("U ngarkua me sukses.");
          setOpen(false);
          setFile(null);
          setDescription("");
        },
        onError: (err) => toast.error(`Ngarkimi dështoi: ${err.message}`),
      },
    );
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !upload.isPending && setOpen(o)}>
      <DialogTrigger asChild>
        <button type="button" className="flex items-center gap-2 rounded-[5px] bg-primary px-4 py-2.5 text-[13px] font-semibold text-primary-foreground">
          <Upload className="h-4 w-4" /> Ngarko
        </button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Ngarko përmbajtje</DialogTitle>
        </DialogHeader>
        <form onSubmit={submit} className="flex flex-col gap-3">
          <label className="flex cursor-pointer flex-col items-center gap-2 rounded-[6px] border border-dashed border-border px-4 py-8 text-center text-[13px] text-muted-foreground">
            <Upload className="h-5 w-5" />
            {file ? <span className="text-foreground">{file.name}</span> : "Zgjidh libër, PDF, Word, tekst, foto ose video (deri 50 MB)"}
            <input aria-label="Skedari" type="file" accept={ACCEPT} className="sr-only" onChange={(e) => pick(e.target.files?.[0])} />
          </label>
          <input required placeholder="Titulli" value={title} onChange={(e) => setTitle(e.target.value)} className="rounded-[5px] border border-border px-3 py-2.5 text-[14px]" />
          <textarea placeholder="Përshkrimi" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="rounded-[5px] border border-border px-3 py-2.5 text-[14px]" />
          <select aria-label="Kategoria" value={category} onChange={(e) => isCategory(e.target.value) && setCategory(e.target.value)} className="rounded-[5px] border border-border px-3 py-2.5 text-[14px]">
            {categories.filter((c) => c.id !== "all").map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
          <button disabled={!file || upload.isPending} className="rounded-[5px] bg-primary py-3 text-[14px] font-semibold text-primary-foreground disabled:opacity-60">
            {upload.isPending ? "Duke ngarkuar…" : "Ngarko"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
