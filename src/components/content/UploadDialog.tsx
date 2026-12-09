import { useState } from "react";
import { toast } from "sonner";
import { FileText, Upload } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ACCEPT, MAX_BYTES, categories, detectCategory, isCategory, type Category } from "@/lib/content";
import { useUpload } from "@/hooks/use-content";

export function UploadDialog({ uid }: { uid: string }) {
  const [open, setOpen] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<Category>("document");
  const [writeTextDirectly, setWriteTextDirectly] = useState(false);
  const [textContent, setTextContent] = useState("");
  const upload = useUpload();
  const isDirectText = category === "text" && writeTextDirectly;

  function pick(f: File | undefined) {
    if (!f) return;
    if (f.size > MAX_BYTES) {
      toast.error("Skedari është më i madh se 50 MB.");
      return;
    }
    setFile(f);
    setTitle(f.name.replace(/\.[^.]+$/, ""));
    setCategory(detectCategory(f.name, f.type));
    setWriteTextDirectly(false);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    let uploadFile = file;

    if (isDirectText) {
      if (!textContent.trim()) {
        toast.error("Shkruaj tekstin para se ta ruash.");
        return;
      }
      const baseName = (title.trim() || "tekst").replace(/[\\/:*?\"<>|]+/g, "-");
      uploadFile = new File([textContent], `${baseName}.txt`, { type: "text/plain" });
    }

    if (!uploadFile) {
      toast.error("Zgjidh një skedar ose shkruaj tekstin.");
      return;
    }

    upload.mutate(
      { file: uploadFile, title: title.trim() || uploadFile.name, description, category, uid },
      {
        onSuccess: () => {
          toast.success("U ruajt me sukses.");
          setOpen(false);
          setFile(null);
          setTitle("");
          setDescription("");
          setTextContent("");
          setCategory("document");
          setWriteTextDirectly(false);
        },
        onError: (err) => toast.error(`Ruajtja dështoi: ${err.message}`),
      },
    );
  }

  function changeCategory(value: string) {
    if (!isCategory(value)) return;
    setCategory(value);
    setFile(null);
    setWriteTextDirectly(value === "text");
  }

  return (
    <Dialog open={open} onOpenChange={(next) => !upload.isPending && setOpen(next)}>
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
          <select
            aria-label="Kategoria"
            value={category}
            onChange={(event) => changeCategory(event.target.value)}
            className="rounded-[5px] border border-border px-3 py-2.5 text-[14px]"
          >
            {categories.filter((entry) => entry.id !== "all").map((entry) => (
              <option key={entry.id} value={entry.id}>{entry.label}</option>
            ))}
          </select>

          {isDirectText ? (
            <>
              <div className="flex items-center gap-2 rounded-[6px] border border-dashed border-border px-4 py-3 text-[13px] text-muted-foreground">
                <FileText className="h-4 w-4" /> Shkruaj ose ngjit tekstin këtu. Do të ruhet si skedar teksti.
              </div>
              <textarea
                aria-label="Teksti"
                required
                autoFocus
                placeholder="Shkruaj ose ngjit tekstin…"
                value={textContent}
                onChange={(event) => setTextContent(event.target.value)}
                rows={9}
                className="rounded-[5px] border border-border px-3 py-2.5 text-[14px]"
              />
              <button
                type="button"
                onClick={() => setWriteTextDirectly(false)}
                className="self-start text-[12px] text-muted-foreground underline"
              >
                Zgjidh një skedar teksti në vend të kësaj
              </button>
            </>
          ) : (
            <>
              <label className="flex cursor-pointer flex-col items-center gap-2 rounded-[6px] border border-dashed border-border px-4 py-8 text-center text-[13px] text-muted-foreground">
                <Upload className="h-5 w-5" />
                {file ? <span className="text-foreground">{file.name}</span> : "Zgjidh libër, PDF, Word, tekst, foto ose video (deri 50 MB)"}
                <input aria-label="Skedari" type="file" accept={ACCEPT} className="sr-only" onChange={(event) => pick(event.target.files?.[0])} />
              </label>
              {category === "text" && (
                <button
                  type="button"
                  onClick={() => { setFile(null); setWriteTextDirectly(true); }}
                  className="self-start text-[12px] text-muted-foreground underline"
                >
                  Ose shkruaj tekstin pa ngarkuar skedar
                </button>
              )}
            </>
          )}

          <input
            required
            placeholder="Titulli"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className="rounded-[5px] border border-border px-3 py-2.5 text-[14px]"
          />
          <textarea
            placeholder="Përshkrimi"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={3}
            className="rounded-[5px] border border-border px-3 py-2.5 text-[14px]"
          />
          <button
            disabled={upload.isPending || (isDirectText ? !textContent.trim() : !file)}
            className="rounded-[5px] bg-primary py-3 text-[14px] font-semibold text-primary-foreground disabled:opacity-60"
          >
            {upload.isPending ? "Duke ruajtur…" : isDirectText ? "Ruaj tekstin" : "Ngarko"}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
