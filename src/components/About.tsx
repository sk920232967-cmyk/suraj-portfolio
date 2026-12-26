"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap, BrainCircuit, Code2, Sparkles } from "lucide-react";
import { PROFILE, STATS } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="relative bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Left: Editorial Photo Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.6 }}
            className="relative flex justify-center lg:col-span-5"
          >
            <div className="relative w-full max-w-[390px] rounded-[36px] bg-[#F8F7F4] p-6 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
              <div className="relative aspect-[4/4.4] overflow-hidden rounded-[28px] bg-gradient-to-tr from-[#FF4D1C] via-[#FF5E2B] to-[#FF8A50]">
                <Image
                  src={PROFILE.portraitPath}
                  alt="Suraj Kumar portrait"
                  fill
                  sizes="(max-width: 768px) 340px, 390px"
                  className="object-cover object-top"
                />
              </div>

              {/* Floating Verified Badge */}
              <div className="absolute -right-4 bottom-10 rounded-2xl border border-black/10 bg-white px-4 py-3 shadow-xl">
                <p className="text-[11px] font-semibold tracking-wider text-[#5C5C5C] uppercase">
                  Current Focus
                </p>
                <p className="mt-0.5 font-display text-sm font-bold text-[#111111]">
                  AI &amp; Full-Stack Apps
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Bio, Education, Approach & Verified Stats */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <p className="flex items-center gap-2 text-sm font-semibold tracking-wide text-[#5C5C5C] uppercase">
              <span className="inline-block h-[2px] w-6 bg-[#FF4D1C]" />
              About Me
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
              Who is{" "}
              <span className="font-serif font-normal italic text-[#FF4D1C]">
                Suraj Kumar?
              </span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#5C5C5C] sm:text-lg">
              {PROFILE.intro}
            </p>

            {/* Education & Problem-Solving Grid */}
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-black/8 bg-[#F8F7F4] p-5">
                <div className="flex items-center gap-2.5 text-[#FF4D1C]">
                  <GraduationCap className="h-5 w-5" />
                  <span className="text-xs font-bold tracking-wider uppercase">
                    Education
                  </span>
                </div>
                <p className="mt-2 font-display text-base font-bold text-[#111111]">
                  {PROFILE.education}
                </p>
                <p className="mt-1 text-sm text-[#5C5C5C]">
                  {PROFILE.year} · {PROFILE.college}
                </p>
              </div>

              <div className="rounded-2xl border border-black/8 bg-[#F8F7F4] p-5">
                <div className="flex items-center gap-2.5 text-[#FF4D1C]">
                  <BrainCircuit className="h-5 w-5" />
                  <span className="text-xs font-bold tracking-wider uppercase">
                    Problem-Solving Approach
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5C5C]">
                  Break down complex ideas into clean, user-centered interfaces powered by
                  practical AI models, rapid iteration, and reliable full-stack engineering.
                </p>
              </div>
            </div>

            {/* Interests Pills */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {[
                { icon: Sparkles, text: "Generative AI & Gemini APIs" },
                { icon: Code2, text: "Modern Web & 3D Interfaces" },
                { icon: BrainCircuit, text: "Software Engineering & Python" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <span
                    key={item.text}
                    className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-1.5 text-xs font-semibold text-[#111111]"
                  >
                    <Icon className="h-3.5 w-3.5 text-[#FF4D1C]" />
                    {item.text}
                  </span>
                );
              })}
            </div>

            {/* Verified Statistics Cards */}
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-black/8 bg-white p-4 shadow-[0_6px_24px_rgba(0,0,0,0.03)] transition-transform duration-300 hover:-translate-y-1 hover:border-[#FF4D1C]/40"
                >
                  <p className="font-display text-2xl font-extrabold text-[#111111] sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs leading-snug font-medium text-[#5C5C5C]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
