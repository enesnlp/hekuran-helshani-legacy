import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useContentList, useContentRealtime, useSignedUrls } from "@/hooks/use-content";
import { categoryLabel, formatDate, formatSize, typeLabel } from "@/lib/content";
import { SignInPanel } from "@/components/content/SignInPanel";
import { Thumb } from "@/components/content/Thumb";

export function UploadedContentSection() {
  const { user, loading } = useAuth();
  const list = useContentList(user?.id);
  useContentRealtime(user?.id);
  const items = list.data ?? [];
  const recent = items.slice(0, 6);
  const urls = useSignedUrls(
    recent.filter((item) => /^(image|video)\//.test(item.mime_type)).map((item) => item.file_path),
  );

  return (
    <section id="uploaded-content" className="bg-sand py-[80px]">
      <div className="mx-auto max-w-[1280px] px-6 md:px-[60px]">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-dark">Biblioteka jote</p>
            <h2 className="mt-2 text-[44px] font-medium leading-none md:text-[64px]">Përmbajtja e ngarkuar</h2>
            <p className="mt-3 max-w-[480px] text-[14px] leading-[1.7] text-foreground/70">
              Skedarët e tu të ruajtur në llogari, të ngarkuar nga faqja Përmbajtja.
            </p>
          </div>
          {user && (
            <Link to="/content" className="mb-1 inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-[13px]">
              Shiko dhe menaxho të gjitha <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        {loading ? (
          <div className="grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((item) => <div key={item} className="aspect-[4/3] animate-pulse rounded-[4px] bg-muted" />)}
          </div>
        ) : !user ? (
          <div className="mx-auto max-w-[440px]">
            <p className="pt-8 text-center text-[14px] text-foreground/70">
              Hyr për të parë skedarët e ngarkuar në llogarinë tënde.
            </p>
            <SignInPanel />
          </div>
        ) : list.isPending ? (
          <div className="grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((item) => <div key={item} className="aspect-[4/3] animate-pulse rounded-[4px] bg-muted" />)}
          </div>
        ) : list.isError ? (
          <p className="py-12 text-center text-red-700">
            Skedarët nuk u hapën. <button type="button" className="underline" onClick={() => void list.refetch()}>Provo përsëri</button>
          </p>
        ) : recent.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-[15px] text-foreground/70">Nuk ke ngarkuar ende asnjë skedar.</p>
            <Link to="/content" className="mt-4 inline-flex rounded-[5px] bg-primary px-4 py-2.5 text-[13px] font-semibold text-primary-foreground">
              Ngarko përmbajtje
            </Link>
          </div>
        ) : (
          <>
            <p className="pt-4 text-right text-[12px] text-muted-foreground">{items.length} skedarë gjithsej</p>
            <div className="grid gap-x-6 gap-y-10 pt-5 pb-2 sm:grid-cols-2 lg:grid-cols-3">
              {recent.map((item) => (
                <Link key={item.id} to="/content/$id" params={{ id: item.id }} className="group flex min-w-0 flex-col">
                  <div className="aspect-[4/3] overflow-hidden rounded-[4px] border border-border bg-background transition group-hover:shadow-md">
                    <Thumb item={item} url={urls.data?.[item.file_path]} />
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.12em] text-foreground/60">
                    <span className="truncate">{categoryLabel(item.category)} · {typeLabel(item)}</span>
                    <span className="shrink-0">{formatSize(item.size_bytes)}</span>
                  </div>
                  <h3 className="mt-1.5 truncate text-[19px] font-medium tracking-[-0.02em]">{item.title}</h3>
                  <p className="text-[13px] text-muted-foreground">{formatDate(item.created_at)}</p>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
