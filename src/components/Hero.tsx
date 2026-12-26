import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

export default function Hero() {
  return (
    <section
      id="top"
      className="scroll-mt-20 border-b border-[#27272A] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col-reverse items-start justify-between gap-10 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#27272A] bg-[#111113] px-3 py-1">
              <span className="h-2 w-2 rounded-full bg-[#F97316]" />
              <span className="font-mono text-xs text-[#A1A1AA]">
                {PROFILE.year} · {PROFILE.location}
              </span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-[#FAFAFA] sm:text-5xl">
              {PROFILE.name}
            </h1>
            <p className="mt-2 text-lg font-medium text-[#F97316] sm:text-xl">
              {PROFILE.role}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
              {PROFILE.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-[#F97316] px-4 py-2.5 text-sm font-semibold text-[#09090B] transition-opacity hover:opacity-90"
              >
                View Projects
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.resumePath}
                download="Suraj-Kumar-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-[#27272A] bg-[#111113] px-4 py-2.5 text-sm font-medium text-[#FAFAFA] transition-colors hover:border-[#3F3F46] hover:bg-[#18181B]"
              >
                <Download className="h-4 w-4 text-[#A1A1AA]" />
                Resume
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#27272A] bg-[#111113] text-[#A1A1AA] transition-colors hover:border-[#3F3F46] hover:text-[#FAFAFA]"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#27272A] bg-[#111113] text-[#A1A1AA] transition-colors hover:border-[#3F3F46] hover:text-[#FAFAFA]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl border border-[#27272A] bg-[#111113] sm:h-40 sm:w-40">
            <Image
              src={PROFILE.portraitPath}
              alt="Suraj Kumar"
              fill
              priority
              sizes="(max-width: 640px) 128px, 160px"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
