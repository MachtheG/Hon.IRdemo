import Link from "next/link";
import { candidate, slogans } from "@/config/site";
import type { Dict } from "@/lib/i18n";
import { Emblem } from "@/components/ui/Emblem";
import { LiteToggle } from "./Motion";

// Yellow footer (client feedback). Text is Mau Forest (5.97:1 on UDA yellow) or ink (10.06:1).
export function Footer({ locale, t }: { locale: string; t: Dict }) {
  const L = (p: string) => `/${locale}${p}`;
  const groups = [
    { title: t.footer.explore, links: [[t.nav.story, "/story"], [t.nav.record, "/record"], [t.nav.plan, "/plan"]] },
    { title: t.footer.about, links: [[t.nav.map, "/map"], [t.nav.gallery, "/gallery"], [t.footer.sources, "/sources"]] },
    { title: t.footer.act, links: [[t.nav.pledge, "/get-involved#pledge"], [t.volunteer.title, "/get-involved#volunteer"], [t.donate.title, "/get-involved#donate"]] },
  ];
  const link = "text-ink hover:text-uda-green-deep hover:underline";
  return (
    <footer className="border-t-[6px] border-white bg-uda-yellow text-uda-green-deep">
      <div className="container-site grid gap-12 py-16 md:grid-cols-[1.3fr_2fr] md:py-20">
        <div>
          <div className="flex items-center gap-4">
            <span className="inline-flex rounded-full bg-white p-1">
              <Emblem size={56} />
            </span>
            <div>
              <p className="font-display text-2xl font-semibold uppercase tracking-[0.12em]">{candidate.short}</p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em]">Governor · Bomet 2027 · {t.footer.party}</p>
            </div>
          </div>
          <p lang="sw" className="mt-6 font-display text-3xl font-semibold leading-tight">
            <span className="block">{slogans.main.line1}</span>
            <span className="mt-1 inline-block bg-white px-2 pb-0.5">{slogans.main.line2}</span>
          </p>
          <p className="mt-3 text-sm font-semibold">{slogans.hashtags.join("  ·  ")}</p>
          <Link prefetch={false} href={L("/get-involved#pledge")} className="btn btn-forest mt-7">{t.hero.pledge}</Link>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {groups.map((g) => (
            <div key={g.title}>
              <p className="border-b-2 border-uda-green-deep/20 pb-2 text-[12px] font-bold uppercase tracking-[0.12em]">{g.title}</p>
              <ul className="mt-4 space-y-1">
                {g.links.map(([label, href]) => (
                  <li key={href}>
                    <Link prefetch={false} href={L(href)} className={`inline-flex min-h-[32px] items-center ${link}`}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-uda-green-deep/20">
        <div className="container-site flex flex-col gap-4 py-6 text-sm md:flex-row md:items-center md:justify-between">
          <p className="text-ink">
            <span aria-hidden className="mr-2 inline-block h-2 w-2 rounded-full bg-uda-green-deep align-middle" />
            {t.footer.tagline}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link prefetch={false} href={L("/sources")} className={link}>{t.footer.sources}</Link>
            <Link prefetch={false} href={L("/privacy")} className={link}>{t.footer.privacy}</Link>
            <Link prefetch={false} href={L("/credits")} className={link}>{t.footer.credits}</Link>
            <LiteToggle label={t.footer.lite} onLabel={t.footer.liteOn} />
          </div>
        </div>
        <p className="container-site pb-8 text-xs text-ink">
          © 2026 {candidate.short} 2027 Campaign · {candidate.party} ({candidate.partyLong}) · {slogans.theme.en}
        </p>
      </div>
    </footer>
  );
}
