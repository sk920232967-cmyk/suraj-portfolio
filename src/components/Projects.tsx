"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink, Terminal } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { GitHubIcon } from "./BrandIcons";

const CATEGORIES = ["All", "AI & Agents", "Web Apps", "Utilities"] as const;

export default function Projects() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");

  const visibleProjects = PROJECTS.filter(
    (p) => filter === "All" || p.category === filter
  );

  return (
    <section id="projects" className="scroll-mt-20 border-b border-[#27272A] py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#F97316] uppercase">
              03 / Projects
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#FAFAFA]">
              Selected Work
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-lg border border-[#27272A] bg-[#111113] p-1">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-[#27272A] text-[#FAFAFA]"
                      : "text-[#A1A1AA] hover:text-[#FAFAFA]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="flex h-full flex-col overflow-hidden rounded-xl border border-[#27272A] bg-[#111113] transition-colors hover:border-[#3F3F46]"
            >
              {/* Preview */}
              {project.screenshot ? (
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#27272A] bg-[#09090B]">
                  <Image
                    src={project.screenshot}
                    alt={`${project.title} preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-top"
                  />
                </div>
              ) : (
                <div className="flex aspect-[16/10] w-full flex-col justify-between border-b border-[#27272A] bg-[#09090B] p-4">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27272A]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27272A]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27272A]" />
                  </div>
                  <div className="flex items-center gap-2 font-mono text-xs text-[#A1A1AA]">
                    <Terminal className="h-4 w-4 text-[#F97316]" />
                    <span>python maha_bg_remover.py</span>
                  </div>
                  <p className="font-mono text-[11px] text-[#71717A]">
                    Desktop Utility · Image &amp; Video
                  </p>
                </div>
              )}

              {/* Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-[#FAFAFA]">
                      {project.title}
                    </h3>
                    <span className="font-mono text-[11px] text-[#A1A1AA]">
                      {project.category}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[#27272A] bg-[#09090B] px-2 py-0.5 font-mono text-[11px] text-[#A1A1AA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {(project.liveUrl || project.githubUrl) && (
                  <div className="mt-5 flex items-center gap-2.5 border-t border-[#27272A] pt-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#FAFAFA] px-3 py-2 text-xs font-semibold text-[#09090B] transition-opacity hover:opacity-90"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#27272A] bg-[#09090B] px-3 py-2 text-xs font-medium text-[#FAFAFA] transition-colors hover:border-[#3F3F46] hover:bg-[#18181B]"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
