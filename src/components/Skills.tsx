import { SKILL_GROUPS } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-b border-[#27272A] py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <p className="font-mono text-xs tracking-wider text-[#F97316] uppercase">
          02 / Skills
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#FAFAFA]">
          Technical Stack
        </h2>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="flex h-full flex-col rounded-xl border border-[#27272A] bg-[#111113] p-5"
            >
              <h3 className="font-mono text-xs font-medium tracking-wider text-[#A1A1AA] uppercase">
                {group.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-[#27272A] bg-[#09090B] px-3 py-1.5 text-xs font-medium text-[#FAFAFA]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
