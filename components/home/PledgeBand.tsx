import { DEMO_MODE } from "@/config/site";
import type { Dict } from "@/lib/i18n";
import { SlotImage } from "@/components/ui/SlotImage";
import { Corners } from "@/components/ui/Corners";
import { PledgeForm } from "@/components/forms/PledgeForm";

export function PledgeBand({ locale, t }: { locale: string; t: Dict }) {
  return (
    <section id="pledge" className="relative isolate overflow-hidden bg-uda-yellow text-uda-green-deep" aria-labelledby="pledge-title">
      <div className="container-site section grid items-center gap-12 lg:grid-cols-[4fr_7fr] lg:gap-20">
        <div className="reveal hidden lg:block">
          <SlotImage slot="pledge-portrait" aspect="aspect-[4/5]" sizes="30vw" caption={false} />
        </div>
        <div className="reveal reveal-d1">
          <p className="kicker !text-uda-green-deep before:!bg-uda-green-deep">{t.pledge.kicker}</p>
          <h2 id="pledge-title" className="mt-4 text-[2.2rem] leading-[1.08] md:text-[3.1rem]">{t.pledge.title}</h2>
          <div className="relative mt-8 rounded-[4px] bg-white p-5 shadow-[var(--shadow-long)] md:p-8">
            <Corners color="#FFC20E" />
            <PledgeForm t={t} locale={locale} demo={DEMO_MODE} />
          </div>
        </div>
      </div>
    </section>
  );
}
