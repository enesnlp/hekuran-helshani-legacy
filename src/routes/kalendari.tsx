import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/kalendari")({
  head: () => ({
    meta: [
      { title: "Kalendari — Hoxhë Hekuran Helshani" },
      { name: "description", content: "Orari javor i ligjëratave, hutbes së xhumasë dhe emisionit në Peace TV." },
      { property: "og:title", content: "Kalendari — Hoxhë Hekuran Helshani" },
      { property: "og:description", content: "Orari javor i ligjëratave, hutbes së xhumasë dhe emisionit në Peace TV." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Kalendari,
});

const events = [
  { day: "E hënë", title: "Emisioni drejtpërdrejt", place: ["Peace TV"], time: "21:00", accent: false },
  { day: "E martë", title: "Ligjëratë", place: ["Xhamia Shqiptare", "Diaspora Osnabrück"], time: "Pas sabahut", accent: true },
  { day: "E enjte", title: "Ligjëratë", place: ["Xhamia Shqiptare", "Diaspora Osnabrück"], time: "Pas sabahut", accent: false },
  { day: "E premte", title: "Hutbeja e xhumasë", place: ["Vendi dhe ora do të njoftohen."], time: "Për t'u konfirmuar", accent: false, muted: true },
  { day: "E shtunë", title: "Ligjëratë", place: ["Xhamia Shqiptare", "Diaspora Osnabrück"], time: "Pas akshamit", accent: true },
];

function Kalendari() {
  return (
    <div className="mx-auto max-w-[1280px] px-6 md:px-[64px]">
      <div className="pt-[100px] text-center">
        <h1 className="text-[64px] font-medium leading-none tracking-[-0.055em] md:text-[96px]">Kalendari</h1>
        <p className="mx-auto mt-7 max-w-[340px] text-[16px] leading-[1.7] text-foreground/70">
          Orari javor i ligjëratave, hutbes së xhumasë dhe emisionit në Peace TV.
        </p>
      </div>
      <div className="mx-auto mt-14 max-w-[890px]">
        <div className="flex items-center justify-between border-b border-border pb-4 text-[14px]">
          <span className="text-[15px]">Çdo javë</span>
          <span className="text-[12px] text-muted-foreground">Koha lokale · Kosovë</span>
        </div>
        <div className="relative md:-ml-[27px] md:border-l md:border-border md:pl-[26px]">
          {events.map((e) => (
            <div key={e.day} className="relative grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 border-b border-border py-6 md:grid-cols-[198px_minmax(0,1fr)_auto]">
              {e.accent && <span className="absolute top-[56px] bottom-[-56px] -left-[27px] hidden w-px bg-gold-dark md:block" />}
              <span className="col-span-2 mb-2 pt-1 text-[12px] font-semibold uppercase tracking-[0.12em] text-gold-dark md:col-span-1 md:mb-0">{e.day}</span>
              <div className="min-w-0">
                <h2 className="text-[26px] font-medium leading-tight">{e.title}</h2>
                <p className="mt-2 text-[15px] text-foreground/70">{e.place.join("  ·  ")}</p>
              </div>
              <span className={`pt-1 text-right ${e.muted ? "text-[12px] text-muted-foreground" : "text-[15px]"}`}>{e.time}</span>
            </div>
          ))}
          <p className="max-w-[540px] py-8 text-[14px] leading-[1.8] text-foreground/70">
            Ligjëratat pas namazit ndjekin orarin e xhamisë. Orët e sabahut dhe akshamit ndryshojnë gjatë vitit.
          </p>
        </div>
      </div>
      <div className="h-16" />
    </div>
  );
}
