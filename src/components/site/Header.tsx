import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ShoppingBag, Menu, X } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";

const links = [
  { to: "/", label: "Kreu" },
  { to: "/biblioteka", label: "Biblioteka" },
  { to: "/", label: "Aplikacioni", hash: "aplikacioni" },
  { to: "/kalendari", label: "Kalendari" },
  { to: "/content", label: "Përmbajtja" },
] satisfies { to: "/" | "/biblioteka" | "/kalendari" | "/content"; label: string; hash?: string }[];

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3">
      <span className="font-serif text-[34px] leading-none tracking-[-0.08em] text-gold">HH</span>
      <span className="leading-tight">
        <span className="block text-[11px] text-foreground/75">Hoxhë</span>
        <span className="block text-[15px] font-medium">Hekuran Helshani</span>
      </span>
    </Link>
  );
}

export function Header() {
  const [lang, setLang] = useState<"SQ" | "EN">("SQ");
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const navCls =
    "relative py-[27px] text-[14px] text-foreground/70 hover:text-foreground data-[status=active]:text-foreground data-[status=active]:after:absolute data-[status=active]:after:inset-x-0 data-[status=active]:after:-bottom-px data-[status=active]:after:h-[2px] data-[status=active]:after:bg-gold-dark";
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-[75px] max-w-[1280px] items-center justify-between px-6 md:px-[64px]">
        <Logo />
        <nav className="hidden items-center gap-[30px] md:flex">
          {links.map((l) => (
            <Link
              key={l.label}
              to={l.to}
              {...("hash" in l ? { hash: l.hash } : {})}
              activeOptions={{ exact: true, includeHash: l.to === "/" }}
              className={navCls}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <div className="hidden rounded-full border border-border p-[3px] text-[12px] sm:flex">
            {(["SQ", "EN"] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                className={`rounded-full px-2.5 py-1.5 ${lang === l ? "bg-muted text-foreground" : "text-muted-foreground"}`}
              >
                {l}
              </button>
            ))}
          </div>
          {user && (
            <button type="button" className="hidden text-[13px] text-foreground/70 hover:text-foreground sm:block" onClick={() => void supabase.auth.signOut()}>
              Dil
            </button>
          )}
          <button type="button" aria-label="Shporta" onClick={() => toast("Shporta është bosh.")}>
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.6} />
          </button>
          <Link to="/" hash="aplikacioni" className="rounded-[5px] bg-primary px-[15px] py-[13px] text-[13px] font-semibold text-primary-foreground">
            Premium
          </Link>
          <button type="button" className="md:hidden" aria-label="Menyja" onClick={() => setOpen(!open)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="flex flex-col border-t border-border px-6 py-2 md:hidden">
          {links.map((l) => (
            <Link key={l.label} to={l.to} {...("hash" in l ? { hash: l.hash } : {})} onClick={() => setOpen(false)} className="py-3 text-[14px]">
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto max-w-[1280px] px-6 md:px-[64px]">
      <div className="border-t border-border py-11 text-center text-[13px] text-muted-foreground">
        © 2026 Hoxhë Hekuran Helshani. Të gjitha të drejtat e rezervuara.
      </div>
    </footer>
  );
}
