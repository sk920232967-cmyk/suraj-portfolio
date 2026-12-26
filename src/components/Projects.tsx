"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Sparkles, ArrowUpRight } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "./BrandIcons";

const CATEGORIES = ["All", "AI & Agents", "E-Commerce", "Web Apps"] as const;

function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4 }}
      className="group flex flex-col overflow-hidden rounded-[26px] border border-black/[0.08] bg-white shadow-[0_8px_28px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF4D1C]/45 hover:shadow-[0_22px_50px_rgba(17,17,17,0.08)]"
    >
      {/* Screenshot */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111111]">
        <Image
          src={project.screenshot}
          alt={`${project.title} live preview`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-60" />
        <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold tracking-wide text-[#111111] uppercase backdrop-blur-sm">
          {project.shortTag}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-display text-xl font-bold text-[#111111] transition-colors group-hover:text-[#FF4D1C]">
            {project.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#5C5C5C]">
            {project.description}
          </p>

          {/* Tech Stack */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-black/[0.07] bg-[#F8F7F4] px-2.5 py-1 text-[11px] font-semibold text-[#111111]/80"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex items-center gap-3 border-t border-black/[0.07] pt-4">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#111111] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#FF4D1C]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Live Preview
          </a>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-black/15 px-4 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#F8F7F4]"
              aria-label={`${project.title} GitHub Source Code`}
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              Source
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");

  const featured = PROJECTS.find((p) => p.featured);
  const rest = PROJECTS.filter(
    (p) => !p.featured && (filter === "All" || p.category === filter)
  );

  return (
    <section id="projects" className="relative bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold tracking-wide text-[#5C5C5C] uppercase">
              <span className="inline-block h-[2px] w-6 bg-[#FF4D1C]" />
              Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
              Let&apos;s Look at My{" "}
              <span className="font-serif font-normal italic text-[#FF4D1C]">
                Projects
              </span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 rounded-full border border-black/10 bg-[#F8F7F4] p-1.5">
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    active ? "text-white" : "text-[#5C5C5C] hover:text-[#111111]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#111111]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Project Spotlight */}
        {featured && (filter === "All" || filter === featured.category) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5 }}
            className="mt-12 overflow-hidden rounded-[32px] border border-black/10 bg-[#111111] text-white shadow-[0_28px_70px_rgba(0,0,0,0.12)]"
          >
            <div className="grid items-center lg:grid-cols-12">
              <div className="relative aspect-[16/11] w-full overflow-hidden lg:col-span-7 lg:aspect-auto lg:h-full lg:min-h-[420px]">
                <Image
                  src={featured.screenshot}
                  alt={`${featured.title} featured screenshot`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-transparent via-transparent to-[#111111]/85 lg:block" />
              </div>

              <div className="p-7 sm:p-10 lg:col-span-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF4D1C] px-3.5 py-1 text-xs font-bold tracking-wider text-white uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  Featured Project
                </span>

                <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {featured.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
                  {featured.description}
                </p>

                <ul className="mt-5 space-y-2 text-sm text-white/85">
                  {featured.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D1C]" />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {featured.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-medium text-white/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={featured.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FF4D1C] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
                  >
                    Live Preview
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  {featured.githubUrl && (
                    <a
                      href={featured.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      GitHub Code
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Project Grid */}
        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
