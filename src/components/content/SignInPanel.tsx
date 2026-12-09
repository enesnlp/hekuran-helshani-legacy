import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

export function SignInPanel() {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "in") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { data, error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/content` } });
        if (error) throw error;
        if (!data.session) setSent(true);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Diçka shkoi keq.");
    } finally {
      setBusy(false);
    }
  }

  if (sent)
    return <p className="mx-auto max-w-[380px] py-16 text-center text-[15px] text-foreground/70">Kontrollo email-in për të konfirmuar llogarinë, pastaj hyr.</p>;

  return (
    <form onSubmit={submit} className="mx-auto flex max-w-[380px] flex-col gap-3 py-12">
      <h2 className="text-center text-[24px] font-medium">{mode === "in" ? "Hyr në llogari" : "Krijo llogari"}</h2>
      <input required type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-[5px] border border-border bg-popover px-4 py-3 text-[14px]" />
      <input required minLength={6} type="password" placeholder="Fjalëkalimi" value={password} onChange={(e) => setPassword(e.target.value)} className="rounded-[5px] border border-border bg-popover px-4 py-3 text-[14px]" />
      <button disabled={busy} className="rounded-[5px] bg-primary py-3 text-[14px] font-semibold text-primary-foreground disabled:opacity-60">
        {busy ? "Duke pritur…" : mode === "in" ? "Hyr" : "Regjistrohu"}
      </button>
      <button type="button" onClick={() => setMode(mode === "in" ? "up" : "in")} className="text-[13px] text-muted-foreground underline">
        {mode === "in" ? "Nuk ke llogari? Regjistrohu" : "Ke llogari? Hyr"}
      </button>
    </form>
  );
}
