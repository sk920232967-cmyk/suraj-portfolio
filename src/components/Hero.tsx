"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, Quote } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import MagneticButton from "./MagneticButton";

const HERO_PILLS = [
  { label: "AI Engineering", accent: false },
  { label: "Python & Gemini", accent: true },
  { label: "Full-Stack Web", accent: false },
  { label: "UI / UX Design", accent: true },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FDFCFB] pt-10 pb-0 sm:pt-14"
    >
      {/* Subtle architectural hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-full max-w-7xl border-x border-black/[0.04]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Centered Editorial Header (Reference-Inspired) */}
        <div className="mx-auto max-w-3xl text-center">
          {/* Availability Pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-1.5 shadow-[0_2px_12px_rgba(0,0,0,0.03)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-[11px] font-semibold tracking-[0.14em] text-[#111111]/80 uppercase">
              Open to AI &amp; Web Opportunities
            </span>
          </motion.div>

          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="flex items-center justify-center gap-2.5 text-sm font-medium text-[#5C5C5C] sm:text-base"
          >
            <span className="inline-block h-[1.5px] w-6 bg-[#FF4D1C]" />
            Hello, I&apos;m
            <span className="inline-block h-[1.5px] w-6 bg-[#FF4D1C]" />
          </motion.p>

          {/* Display Name */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-2 font-display text-5xl leading-[1.02] font-extrabold tracking-tight text-[#111111] sm:text-6xl lg:text-[4.5rem]"
          >
            Suraj{" "}
            <span className="relative inline-block font-serif font-normal italic text-[#FF4D1C]">
              Kumar
              <svg
                aria-hidden="true"
                className="absolute -top-2 -right-6 h-5 w-5 text-[#FF4D1C]"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
              </svg>
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="mt-3 text-base font-medium text-[#5C5C5C] sm:text-lg"
          >
            Aspiring AI Engineer &amp; Creative Developer ·{" "}
            <span className="text-[#111111]">B.Tech AIML, Faridabad</span>
          </motion.p>
        </div>

        {/* 3-Column Editorial Showcase */}
        <div className="mt-8 grid items-end gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Editorial Quote & Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="order-2 flex flex-col justify-between pb-10 lg:order-1 lg:col-span-4"
          >
            <div className="rounded-3xl border border-black/[0.08] bg-white p-6 shadow-[0_12px_36px_rgba(0,0,0,0.03)]">
              <Quote className="h-6 w-6 text-[#FF4D1C]" />
              <p className="mt-3 text-sm leading-relaxed text-[#444444] sm:text-[15px]">
                {PROFILE.intro}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-black/[0.07] pt-4">
                <div>
                  <p className="font-display text-2xl font-extrabold text-[#111111]">
                    9+
                  </p>
                  <p className="text-xs font-medium text-[#5C5C5C]">
                    Live Deployed Apps
                  </p>
                </div>
                <div className="h-8 w-[1px] bg-black/10" />
                <div>
                  <p className="font-display text-2xl font-extrabold text-[#111111]">
                    5
                  </p>
                  <p className="text-xs font-medium text-[#5C5C5C]">
                    AI &amp; Python Certs
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Center Column: Cutout Portrait + Orange Arch + Overlapping Pill CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="order-1 relative flex flex-col items-center justify-end lg:order-2 lg:col-span-4"
          >
            <div className="relative flex h-[380px] w-full max-w-[360px] items-end justify-center sm:h-[430px]">
              {/* Signature Orange Arch Backdrop (offset editorial arch) */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 h-[335px] w-[290px] translate-x-2.5 translate-y-1 rounded-t-full bg-gradient-to-t from-[#FF3D0D] via-[#FF4D1C] to-[#FF7648] shadow-[0_24px_60px_rgba(255,77,28,0.28)] sm:h-[385px] sm:w-[335px]"
              />

              {/* Portrait Arch Frame */}
              <div className="relative z-10 h-[335px] w-[290px] overflow-hidden rounded-t-full border-4 border-[#FF4D1C] bg-white shadow-inner sm:h-[385px] sm:w-[335px]">
                <Image
                  src={PROFILE.portraitPath}
                  alt="Suraj Kumar — Aspiring AI Engineer"
                  fill
                  priority
                  sizes="(max-width: 640px) 290px, 335px"
                  className="object-cover object-top"
                />
              </div>

              {/* Overlapping Dual CTA Pill (Reference-Inspired) */}
              <div className="absolute bottom-5 z-20 flex items-center gap-1.5 rounded-full border border-black/10 bg-white/95 p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.16)] backdrop-blur-md">
                <MagneticButton strength={0.14}>
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#FF4D1C] sm:text-sm"
                  >
                    Explore Work
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </MagneticButton>
                <MagneticButton strength={0.14}>
                  <a
                    href={PROFILE.resumePath}
                    download="Suraj-Kumar-Resume.pdf"
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-[#F8F7F4] hover:text-[#FF4D1C] sm:text-sm"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Resume
                  </a>
                </MagneticButton>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Rotating Stamp, Skill Pills & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="order-3 flex flex-col items-start justify-between gap-6 pb-10 lg:items-end lg:col-span-4"
          >
            {/* Rotating Editorial Stamp */}
            <div className="hidden items-center justify-center rounded-full border border-black/10 bg-white p-2 shadow-sm lg:flex">
              <div className="relative flex h-24 w-24 items-center justify-center">
                <svg
                  viewBox="0 0 100 100"
                  className="h-24 w-24 animate-spin-slow text-[#111111]"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="heroStampPath"
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text className="fill-current text-[8.2px] font-bold tracking-[0.17em] uppercase">
                    <textPath href="#heroStampPath">
                      AVAILABLE FOR WORK • AI ENGINEER •&#160;
                    </textPath>
                  </text>
                </svg>
                <span className="absolute h-2.5 w-2.5 rounded-full bg-[#FF4D1C]" />
              </div>
            </div>

            {/* Clean Skill Pills */}
            <div className="flex flex-wrap gap-2 lg:justify-end">
              {HERO_PILLS.map((pill) => (
                <span
                  key={pill.label}
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-transform duration-200 hover:-translate-y-0.5 ${
                    pill.accent
                      ? "bg-[#FF4D1C] text-white shadow-[0_6px_18px_rgba(255,77,28,0.22)]"
                      : "border border-black/10 bg-[#111111] text-white"
                  }`}
                >
                  {pill.label}
                </span>
              ))}
            </div>

            {/* Social Links Row */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold tracking-wider text-[#5C5C5C] uppercase">
                Connect
              </span>
              <span className="h-[1px] w-6 bg-black/15" />
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-black/12 bg-white text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-black/12 bg-white text-[#111111] transition-colors hover:border-[#FF4D1C] hover:bg-[#FF4D1C] hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
