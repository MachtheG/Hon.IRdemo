import Link from "next/link";
import { trustStats } from "@/data/record";

export function TrustStrip({ locale, title }: { locale: string; title: string }) {
  return (
    <section aria-label={title} className="border-y border-uda-green-deep/10 bg-uda-yellow text-uda-green-deep">
      <div className="container-site">
        <ul className="grid grid-cols-2 divide-uda-green-deep/15 lg:grid-cols-4 lg:divide-x">
          {trustStats.map((s, i) => (
            <li key={s.label} className={`reveal reveal-d${i % 4} border-uda-green-deep/15 py-8 lg:px-8 lg:py-12 ${i < 2 ? "border-b lg:border-b-0" : ""} ${i % 2 === 0 ? "pr-4" : "pl-4 lg:pl-8"} first:lg:pl-0`}>
              <Link prefetch={false} href={`/${locale}/sources#fact-${s.factId}`} className="group block">
                <span className="block font-display text-5xl font-semibold leading-none text-uda-green-deep md:text-6xl">{s.value}</span>
                <span className="mt-3 block text-[15px] leading-snug text-ink">{s.label}</span>
                <span className="mt-2 inline-block text-[12px] font-semibold text-uda-green-deep underline decoration-uda-green-deep/40 underline-offset-2">
                  Source ↗
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
