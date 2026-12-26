"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap, Rocket, ArrowUpRight } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { JOURNEY_ITEMS, PROFILE } from "@/data/portfolio";

const TYPE_ICON = {
  Education: GraduationCap,
  Certification: Award,
  Milestone: Rocket,
};

export default function Journey() {
  return (
    <section id="experience" className="relative bg-[#F8F7F4] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold tracking-wide text-[#5C5C5C] uppercase">
              <span className="inline-block h-[2px] w-6 bg-[#FF4D1C]" />
              Experience &amp; Journey
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
              Education, Certifications &amp;{" "}
              <span className="font-serif font-normal italic text-[#FF4D1C]">
                Milestones
              </span>
            </h2>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative mt-14 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-5 before:w-[2px] before:bg-black/10 md:before:left-1/2 md:before:-translate-x-1/2">
          {JOURNEY_ITEMS.map((item, idx) => {
            const Icon = TYPE_ICON[item.type];
            const isLeft = idx % 2 === 0;

            return (
              <motion.div
                key={`${item.title}-${idx}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`relative flex flex-col md:flex-row ${
                  isLeft ? "md:justify-start" : "md:justify-end"
                }`}
              >
                {/* Node dot */}
                <span className="absolute top-6 left-5 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[#F8F7F4] bg-[#FF4D1C] text-white md:left-1/2">
                  <Icon className="h-3.5 w-3.5" />
                </span>

                <div
                  className={`ml-12 rounded-[26px] border border-black/10 bg-white p-6 shadow-[0_10px_30px_rgba(0,0,0,0.03)] transition-colors hover:border-[#FF4D1C]/50 md:ml-0 md:w-[46%]`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#FF4D1C]/10 px-3 py-1 text-xs font-bold text-[#FF4D1C]">
                      {item.period}
                    </span>
                    <span className="text-xs font-semibold tracking-wider text-[#5C5C5C] uppercase">
                      {item.type}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-[#111111] sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#111111]/75">
                    {item.organization}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C5C5C]">
                    {item.description}
                  </p>
                  {item.credentialCode && (
                    <p className="mt-3 font-mono text-xs text-[#111111]/65">
                      Verified Credential · {item.credentialCode}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* LinkedIn & GitHub Connect Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[32px] bg-[#111111] p-8 text-white shadow-xl sm:p-10 lg:flex-row lg:items-center"
        >
          <div>
            <p className="text-xs font-bold tracking-widest text-[#FF4D1C] uppercase">
              Professional Network
            </p>
            <h3 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
              Let&apos;s Connect on LinkedIn &amp; GitHub
            </h3>
            <p className="mt-2 max-w-xl text-sm text-white/70 sm:text-base">
              Follow my journey in AI Engineering, explore my open-source repositories, or
              reach out for collaborations and internships.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#FF4D1C] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
            >
              <LinkedInIcon className="h-4 w-4" />
              Connect With Me
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub Profile
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
