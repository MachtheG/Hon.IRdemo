import { slogans } from "@/config/site";
import { Corners } from "@/components/ui/Corners";
import { Emblem } from "@/components/ui/Emblem";

// Brand kit "Chanzo" — 01 · The idea + the four pillars.
// DRAFT — awaiting candidate sign-off: confirm the four pillars with the candidate.

const icon = {
  maji: (
    <path d="M12 3c3.5 4.6 6 8 6 11a6 6 0 0 1-12 0c0-3 2.5-6.4 6-11z" stroke="#3FA9D6" />
  ),
  chai: (
    <>
      <path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14z" stroke="#0B7A3B" />
      <path d="M5 19l8-8" stroke="#0B7A3B" />
    </>
  ),
  maziwa: (
    <>
      <path d="M9 3h6v3l2 3v11a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V9l2-3z" stroke="#0B4F2E" />
      <path d="M7 12h10" stroke="#0B4F2E" />
    </>
  ),
  barabara: (
    <>
      <path d="M9 3L5 21M15 3l4 18" stroke="#A4472B" />
      <path d="M12 5v2M12 10.5v2.5M12 16.5V19" stroke="#FFC20E" />
    </>
  ),
};

const pillars: { key: keyof typeof icon; sw: string; en: string; line: string }[] = [
  { key: "maji", sw: "Maji", en: "Water", line: "Clean water from Bomet's own rivers." },
  { key: "chai", sw: "Chai", en: "Tea", line: "A better tea bonus for the grower." },
  { key: "maziwa", sw: "Maziwa", en: "Milk", line: "Co-ops, coolers and fair milk prices." },
  { key: "barabara", sw: "Barabara", en: "Roads", line: "Roads to every boma, all year." },
];

export function Chanzo({ draftLabel }: { draftLabel: string }) {
  return (
    <section className="section" aria-labelledby="chanzo-title">
      <div className="container-site grid items-start gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div className="reveal">
          <p className="kicker">01 · The idea</p>
          <h2 id="chanzo-title" className="mt-4 text-[2.4rem] md:text-[3.2rem]">
            <span lang="sw">Chanzo</span> means “the source”
          </h2>
          <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-ink/90">
            <p>The Nyangores and Amala rivers rise in Bomet and flow out to become the Mara. Bomet starts things the whole region depends on.</p>
            <p>
              <strong className="font-semibold text-uda-green-deep">For Bomet:</strong> Isaac Rutto was the founding governor — the source of devolution
              here. He started this work; now he asks to finish it.
            </p>
            <p>
              <strong className="font-semibold text-uda-green-deep">For every home:</strong> <em lang="sw">Boma</em> is the homestead. The promise is
              concrete — water, tea and milk prices, and roads reaching every boma, not just the town.
            </p>
          </div>
          <div className="mt-8 flex items-center gap-4 rounded-[4px] border border-rule bg-white p-5">
            <Emblem size={56} />
            <p className="text-[15px] leading-snug text-muted">
              <span lang="sw" className="block font-display text-xl text-uda-green-deep">“{slogans.rally.call}” — “{slogans.rally.response}”</span>
              The rally call: Bomet, our source — every home.
            </p>
          </div>
        </div>

        <div className="reveal reveal-d1">
          <ul className="grid grid-cols-2 gap-4">
            {pillars.map((p) => (
              <li key={p.key} className="relative rounded-[4px] border border-rule border-t-4 border-t-uda-yellow bg-white p-6">
                <Corners size={14} inset={6} color="#FFC20E" weight={2} />
                <svg aria-hidden viewBox="0 0 24 24" className="h-8 w-8" fill="none" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  {icon[p.key]}
                </svg>
                <p className="mt-4 font-display text-[1.75rem] font-semibold leading-none text-uda-green-deep" lang="sw">{p.sw}</p>
                <p className="mt-1 text-[12px] font-semibold uppercase tracking-[0.14em] text-soil">{p.en}</p>
                <p className="mt-3 text-[15px] leading-snug text-muted">{p.line}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-center gap-2 text-[13px] text-muted">
            <span className="tag tag-draft">{draftLabel}</span> The four pillars, ready for his manifesto points — to be confirmed with the candidate.
          </p>
        </div>
      </div>
    </section>
  );
}
