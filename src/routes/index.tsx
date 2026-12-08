import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Apple, Play } from "lucide-react";
import { toast } from "sonner";
import hero from "@/assets/hero.jpg.asset.json";
import about from "@/assets/about.jpg.asset.json";
import phone from "@/assets/phone.jpg.asset.json";
import { books } from "@/data/books";
import { BookCard } from "@/components/site/BookCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hoxhë Hekuran Helshani — Ligjërata dhe libra" },
      { name: "description", content: "Ligjëratat dhe librat e Hoxhë Hekuran Helshani në telefonin tënd." },
      { property: "og:title", content: "Hoxhë Hekuran Helshani" },
      { property: "og:description", content: "Ligjëratat dhe librat e Hoxhë Hekuran Helshani në telefonin tënd." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const channels = ["Facebook", "Instagram", "YouTube", "TikTok"];
const featured = books.find((b) => b.kind === "fizik");
const small = books.slice(0, 2);

function Index() {
  return (
    <>
      <section className="relative h-[500px] overflow-hidden bg-ink">
        <img src={hero.url} alt="Hoxhë Hekuran Helshani" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-left" />
        <div className="absolute inset-0 bg-linear-to-r from-transparent via-ink/30 to-ink/70" />
        <div className="relative mx-auto flex h-full max-w-[1280px] items-center px-6 md:justify-end md:px-[64px]">
          <div className="w-full max-w-[560px] text-ink-foreground md:mr-[40px]">
            <p className="text-[24px] text-gold">Hoxhë</p>
            <h1 className="mt-1 text-[52px] font-medium leading-[1] md:text-[76px]">Hekuran Helshani</h1>
            <p className="mt-5 text-[15px] opacity-90">Ligjëratat dhe librat në telefonin tënd.</p>
            <Link to="/" hash="aplikacioni" className="mt-6 inline-block rounded-[5px] bg-background px-5 py-3 text-[14px] font-medium text-foreground">
              Shkarko aplikacionin
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1280px] items-center gap-12 px-6 py-[62px] md:grid-cols-[1fr_510px] md:px-[64px] lg:pl-[120px]">
        <div className="max-w-[470px]">
          <h2 className="text-[44px] font-medium leading-[1.05] md:text-[60px]">Rreth Hoxhë Hekuran Helshani</h2>
          <p className="mt-7 text-[14.5px] leading-[1.75] text-foreground/70">
            Hoxhë Hekuran Helshani është imam dhe autor i librave e ligjëratave islame. U shkollua në Medresenë
            “Alaudin” në Prishtinë, mësoi arabisht në Aman dhe studioi hadithin në Universitetin Islamik të Medinës.
          </p>
          <p className="mt-4 text-[14.5px] leading-[1.75] text-foreground/70">
            Pas kthimit në Kosovë, veproi kryesisht në Mitrovicë dhe Prishtinë. Në ligjëratat dhe librat e tij flet
            për besimin islam dhe përmirësimin individual e familjar. Ndër librat që ka botuar janë “Ta Njohim
            Allahun”, “Adhurimet e Zemrës”, “Myzhde Agu” dhe “Harta e Kthimit tek Allahu”.
          </p>
        </div>
        <img src={about.url} alt="Portret i Hoxhë Hekuran Helshani" loading="lazy" className="aspect-[510/500] w-full rounded-[2px] object-cover" />
      </section>

      <section className="bg-sand py-[80px]">
        <div className="mx-auto max-w-[1280px] px-6 md:px-[60px]">
          <div className="flex items-end justify-between">
            <h2 className="text-[48px] font-medium leading-none md:text-[64px]">Libraria</h2>
            <Link to="/biblioteka" className="mb-2 flex items-center gap-2 border-b border-foreground/30 pb-1 text-[13px]">
              Eksploro librarinë <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-8 grid gap-8 lg:grid-cols-[622px_1fr]">
            {featured && (
              <Link to="/biblioteka" className="relative block h-[473px] overflow-hidden rounded-[3px] shadow-lg">
                <img src={featured.image} alt={featured.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/10 to-transparent" />
                <div className="absolute inset-x-[36px] bottom-[34px] flex items-end justify-between text-ink-foreground">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em]">Botim fizik</p>
                    <h3 className="mt-2 text-[44px] font-medium leading-tight">{featured.title}</h3>
                    <p className="text-[12px] opacity-90">{featured.subtitle}</p>
                  </div>
                  <ArrowUpRight className="mb-1 h-4 w-4" />
                </div>
              </Link>
            )}
            <div className="grid gap-8 sm:grid-cols-2">
              {small.map((b) => <BookCard key={b.id} book={b} />)}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink py-[100px] text-ink-foreground">
        <div className="mx-auto grid max-w-[1280px] gap-8 px-6 md:grid-cols-[285px_1fr] md:px-[110px]">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">Lexo diçka sot</p>
            <p className="mt-3 font-serif text-[64px] italic leading-none text-gold">"</p>
          </div>
          <div>
            <blockquote className="max-w-[760px] text-[34px] font-normal leading-[1.3] tracking-[-0.02em] md:text-[46px]">
              Kush ndjek një rrugë për të kërkuar dije, Allahu ia lehtëson atij rrugën për në Xhenet.
            </blockquote>
            <p className="mt-8 text-[12px]">
              Profeti Muhamed ﷺ · <span className="border-b border-ink-foreground/50">Sahih Muslim 2699a</span>
            </p>
            <p className="mt-3 text-[10px] opacity-40">Përditëson i kuptimit.</p>
          </div>
        </div>
      </section>

      <section id="aplikacioni" className="mx-auto grid max-w-[1280px] scroll-mt-20 items-center gap-12 px-6 py-[72px] md:grid-cols-[1fr_488px] md:px-[64px] lg:pl-[140px] lg:pr-[140px]">
        <div>
          <h2 className="text-[44px] font-medium leading-[1.05] md:text-[60px]">Aplikacioni Hoxhë Hekuran Helshani</h2>
          <p className="mt-4 max-w-[380px] text-[15px] leading-[1.6] text-foreground/70">
            Dëgjo ligjërata, lexo libra, ruaj shënimet e tua dhe ndiq përparimin tënd.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {[
              { icon: Apple, label: "App Store" },
              { icon: Play, label: "Google Play" },
            ].map(({ icon: Icon, label }) => (
              <button key={label} type="button" onClick={() => toast(`${label}: së shpejti`)} className="flex items-center gap-3 rounded-[6px] border border-border bg-popover px-4 py-2.5 text-left shadow-xs">
                <Icon className="h-5 w-5" strokeWidth={1.6} />
                <span className="leading-tight">
                  <span className="block text-[9px] text-muted-foreground">Shkarko në</span>
                  <span className="block text-[15px]">{label}</span>
                </span>
              </button>
            ))}
          </div>
          <button type="button" onClick={() => toast("Veçoritë e aplikacionit së shpejti.")} className="mt-6 flex items-center gap-2 border-b border-foreground/40 pb-0.5 text-[13px]">
            Veçoritë e aplikacionit <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <img src={phone.url} alt="Aplikacioni në telefon" loading="lazy" className="aspect-[488/610] w-full rounded-[2px] object-cover" />
      </section>

      <section className="mx-auto grid max-w-[1280px] items-center gap-8 px-6 py-[60px] md:px-[60px] lg:grid-cols-[1fr_570px]">
        <h2 className="text-[40px] font-medium md:text-[52px]">Kanalet zyrtare</h2>
        <div className="grid grid-cols-2 border-y border-border sm:grid-cols-4">
          {channels.map((c) => (
            <a key={c} href={`https://www.${c.toLowerCase()}.com`} target="_blank" rel="noreferrer" className="flex items-center justify-between border-l border-border px-4 py-7 text-[20px] tracking-[-0.02em] hover:bg-sand">
              {c} <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
