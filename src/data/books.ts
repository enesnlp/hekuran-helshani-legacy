import myzhde from "@/assets/myzhde.jpg.asset.json";
import adhurimet from "@/assets/adhurimet.jpg.asset.json";
import harta from "@/assets/harta.jpg.asset.json";
import dua from "@/assets/dua.jpg.asset.json";
import kuptime from "@/assets/kuptime.jpg.asset.json";
import udhetar from "@/assets/udhetar.jpg.asset.json";
import lutje from "@/assets/lutje.jpg.asset.json";
import tanjohim from "@/assets/tanjohim.jpg.asset.json";

export type Book = {
  id: string;
  title: string;
  subtitle: string;
  meta: string;
  kind: "pdf" | "fizik";
  image: string;
};

export const books: Book[] = [
  { id: "myzhde-agu", title: "Myzhde Agu", subtitle: "Përsiatje kuranore · Vëllimi i parë", meta: "180 faqe", kind: "pdf", image: myzhde.url },
  { id: "adhurimet", title: "Adhurimet e zemrës", subtitle: "Një lexim për botën e brendshme", meta: "55 faqe", kind: "pdf", image: adhurimet.url },
  { id: "harta", title: "Harta e Kthimit", subtitle: "Harta e kthimit te Allahu në Ramazan", meta: "43 faqe", kind: "pdf", image: harta.url },
  { id: "dua", title: "Dua me kuptimet e emrave të Allahut", subtitle: "Njohje, afërsi dhe lutje", meta: "22 faqe", kind: "pdf", image: dua.url },
  { id: "kuptime", title: "Kuptime të rëndësishme", subtitle: "Të njohësh për t'u afruar", meta: "207 faqe", kind: "pdf", image: kuptime.url },
  { id: "udhetar", title: "Udhëtar në Ramazan", subtitle: "Një shoqërues për muajin e bekuar", meta: "209 faqe", kind: "pdf", image: udhetar.url },
  { id: "lutje", title: "Lutje të përzgjedhura", subtitle: "Fjalë që i mbajmë pranë", meta: "Përmbledhje", kind: "pdf", image: lutje.url },
  { id: "ta-njohim", title: "Ta Njohim Allahun", subtitle: "Koleksioni i plotë · 7 vëllime", meta: "80,00 €", kind: "fizik", image: tanjohim.url },
];
