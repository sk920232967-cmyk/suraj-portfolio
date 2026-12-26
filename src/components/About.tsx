import { PROFILE } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 border-b border-[#27272A] py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-mono text-xs tracking-wider text-[#F97316] uppercase">
              01 / About
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#FAFAFA]">
              Background &amp; Focus
            </h2>
          </div>

          <div className="space-y-4 md:col-span-8">
            <p className="text-base leading-relaxed text-[#A1A1AA]">
              {PROFILE.aboutExtended}
            </p>
            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              <div className="rounded-xl border border-[#27272A] bg-[#111113] p-4">
                <p className="font-mono text-xs text-[#A1A1AA]">DEGREE</p>
                <p className="mt-1 text-sm font-medium text-[#FAFAFA]">
                  B.Tech in AI &amp; Machine Learning
                </p>
                <p className="mt-0.5 text-xs text-[#A1A1AA]">{PROFILE.college}</p>
              </div>
              <div className="rounded-xl border border-[#27272A] bg-[#111113] p-4">
                <p className="font-mono text-xs text-[#A1A1AA]">CURRENTLY BUILDING</p>
                <p className="mt-1 text-sm font-medium text-[#FAFAFA]">
                  AI Assistants &amp; Web Apps
                </p>
                <p className="mt-0.5 text-xs text-[#A1A1AA]">
                  Python, TypeScript, React &amp; Gemini API
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
