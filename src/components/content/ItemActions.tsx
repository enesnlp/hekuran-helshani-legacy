import { useState } from "react";
import { toast } from "sonner";
import { Download, Pencil, Trash2 } from "lucide-react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { categories, isCategory, type Category, type ContentItem } from "@/lib/content";
import { downloadUrl, useDeleteItem, useUpdateItem } from "@/hooks/use-content";

const btn = "flex items-center gap-1.5 rounded-[5px] border border-border px-3 py-2 text-[13px] hover:bg-muted";

export function DownloadButton({ item }: { item: ContentItem }) {
  async function go() {
    try {
      window.location.assign(await downloadUrl(item.file_path, item.file_name));
    } catch {
      toast.error("Shkarkimi dështoi.");
    }
  }
  return <button type="button" className={btn} onClick={() => void go()}><Download className="h-4 w-4" /> Shkarko</button>;
}

export function EditButton({ item }: { item: ContentItem }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(item.title);
  const [description, setDescription] = useState(item.description);
  const [category, setCategory] = useState<Category>(isCategory(item.category) ? item.category : "document");
  const update = useUpdateItem();
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><button type="button" className={btn}><Pencil className="h-4 w-4" /> Ndrysho</button></DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Ndrysho të dhënat</DialogTitle></DialogHeader>
        <form
          className="flex flex-col gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            update.mutate({ id: item.id, title: title.trim() || item.title, description, category }, {
              onSuccess: () => { toast.success("U ruajt."); setOpen(false); },
              onError: (err) => toast.error(err.message),
            });
          }}
        >
          <input aria-label="Titulli" required value={title} onChange={(e) => setTitle(e.target.value)} className="rounded-[5px] border border-border px-3 py-2.5 text-[14px]" />
          <textarea aria-label="Përshkrimi" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} className="rounded-[5px] border border-border px-3 py-2.5 text-[14px]" />
          <select aria-label="Kategoria" value={category} onChange={(e) => isCategory(e.target.value) && setCategory(e.target.value)} className="rounded-[5px] border border-border px-3 py-2.5 text-[14px]">
            {categories.filter((c) => c.id !== "all").map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
          <button disabled={update.isPending} className="rounded-[5px] bg-primary py-3 text-[14px] font-semibold text-primary-foreground disabled:opacity-60">{update.isPending ? "Duke ruajtur…" : "Ruaj"}</button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function DeleteButton({ item, onDeleted }: { item: ContentItem; onDeleted?: () => void }) {
  const del = useDeleteItem();
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild><button type="button" className={`${btn} text-red-700`}><Trash2 className="h-4 w-4" /> Fshi</button></AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Ta fshij “{item.title}”?</AlertDialogTitle>
          <AlertDialogDescription>Skedari do të fshihet përgjithmonë dhe nuk mund të rikthehet.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Anulo</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => del.mutate(item, { onSuccess: () => { toast.success("U fshi."); onDeleted?.(); }, onError: (err) => toast.error(err.message) })}
          >
            Fshi
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
