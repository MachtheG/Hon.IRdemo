import Image from "next/image";
import Link from "next/link";
import { candidate, slogans } from "@/config/site";
import type { Dict } from "@/lib/i18n";
import { resolveSlot, objectPosition } from "@/lib/photos";
import { Placeholder } from "@/components/ui/Placeholder";
import { Emblem } from "@/components/ui/Emblem";

/** Brand-kit "Chanzo" hero: his photo beside a Mau Forest panel carrying the
 *  two-tone slogan. Nothing is ever laid over his face. */
export function Hero({ locale, t }: { locale: string; t: Dict }) {
  const r = resolveSlot("hero");
  return (
    <section aria-labelledby="hero-title" className="relative isolate grid bg-uda-green-deep lg:min-h-[88svh] lg:grid-cols-[1.05fr_1fr]">
      {/* Photo */}
      <div className="relative h-[52svh] min-h-[20rem] overflow-hidden md:h-[60svh] lg:h-auto">
        {r.kind === "photo" ? (
          <div className="kenburns absolute inset-0" style={{ transformOrigin: objectPosition(r.photo) }}>
            <Image
              src={r.photo.src}
              alt={r.photo.alt}
              fill
              priority
              fetchPriority="high"
              sizes="(min-width: 1024px) 52vw, 100vw"
              quality={85}
              placeholder="blur"
              blurDataURL={r.photo.blur}
              className="object-cover"
              style={{ objectPosition: objectPosition(r.photo) }}
            />
          </div>
        ) : (
          <Placeholder describe={r.slot.describe} slotKey={r.slot.key} />
        )}
        {/* soft edge into the panel */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-uda-green-deep/90 to-transparent lg:inset-y-0 lg:left-auto lg:right-0 lg:h-auto lg:w-24 lg:bg-gradient-to-l" />
      </div>

      {/* Panel */}
      <div className="relative flex items-center overflow-hidden text-white">
        <Emblem size={520} tone="light" className="pointer-events-none absolute -bottom-40 -right-40 opacity-[0.06]" />
        <div className="relative w-full px-4 py-12 md:px-10 lg:px-14 lg:py-20 xl:px-20">
          <div className="rise flex items-center gap-4">
            <Emblem size={64} tone="light" title="Chanzo emblem" />
            <div>
              <h1 id="hero-title" className="font-display text-[1.9rem] font-semibold uppercase leading-none tracking-[0.14em] !text-white md:text-[2.2rem]">
                {candidate.first} {candidate.last}
              </h1>
              <p className="mt-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-uda-yellow">{t.hero.kicker}</p>
            </div>
          </div>

          <p lang="sw" className="mt-10 font-display text-[2.6rem] font-semibold leading-[1] tracking-[-0.01em] sm:text-[3.6rem] lg:text-[3.5rem] xl:text-[4.2rem]">
            <span className="block whitespace-nowrap text-white">{slogans.main.line1}</span>
            <span className="block whitespace-nowrap text-uda-yellow">{slogans.main.line2}</span>
          </p>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/90">
            “{slogans.main.gloss}” {slogans.story}
          </p>

          <div className="rise rise-d2 mt-9 flex flex-col gap-3 sm:flex-row">
            <Link prefetch={false} href={`/${locale}/get-involved#pledge`} className="btn btn-yellow px-7 text-base">{t.hero.pledge}</Link>
            <Link prefetch={false} href={`/${locale}/record`} className="btn btn-outline-light px-7 text-base">{t.hero.record}</Link>
          </div>
          <p className="mt-8 text-[13px] font-semibold tracking-[0.08em] text-white/80">
            {slogans.hashtags.join("  ·  ")}
          </p>
        </div>
      </div>
    </section>
  );
}
