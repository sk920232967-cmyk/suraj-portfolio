import { JOURNEY_ITEMS } from "@/data/portfolio";

export default function Journey() {
  return (
    <section id="experience" className="scroll-mt-20 border-b border-[#27272A] py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <p className="font-mono text-xs tracking-wider text-[#F97316] uppercase">
          04 / Education &amp; Certifications
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#FAFAFA]">
          Academic &amp; Learning Timeline
        </h2>

        <div className="mt-8 divide-y divide-[#27272A] rounded-xl border border-[#27272A] bg-[#111113]">
          {JOURNEY_ITEMS.map((item, idx) => (
            <div
              key={`${item.title}-${idx}`}
              className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-start sm:gap-6"
            >
              <div className="sm:w-44 sm:shrink-0">
                <p className="font-mono text-xs text-[#F97316]">{item.period}</p>
                <p className="mt-1 font-mono text-[11px] text-[#A1A1AA] uppercase">
                  {item.type}
                </p>
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-[#FAFAFA] sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-[#A1A1AA]">
                  {item.organization}
                </p>
                <p className="mt-2 text-sm text-[#A1A1AA]">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
