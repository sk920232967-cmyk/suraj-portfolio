"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";

export default function Skills() {
  const [activeId, setActiveId] = useState<string>("programming");

  return (
    <section id="skills" className="relative bg-[#F8F7F4] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold tracking-wide text-[#5C5C5C] uppercase">
              <span className="inline-block h-[2px] w-6 bg-[#FF4D1C]" />
              Technical Stack
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
              Skills &amp;{" "}
              <span className="font-serif font-normal italic text-[#FF4D1C]">
                Capabilities
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5C5C5C] sm:text-base">
            A practical toolkit spanning AI engineering, data science, full-stack web
            development, and visual product design.
          </p>
        </div>

        {/* Interactive Editorial Accordion + Grid (inspired by reference) */}
        <div className="mt-12 space-y-4">
          {SKILL_CATEGORIES.map((category) => {
            const isOpen = activeId === category.id;

            return (
              <motion.div
                key={category.id}
                layout
                onClick={() => setActiveId(category.id)}
                className={`cursor-pointer overflow-hidden rounded-[28px] border transition-colors duration-300 ${
                  isOpen
                    ? "border-[#111111] bg-[#111111] text-white shadow-[0_24px_60px_rgba(17,17,17,0.16)]"
                    : "border-black/10 bg-white text-[#111111] hover:border-[#FF4D1C]/50"
                }`}
              >
                <div className="flex items-center justify-between gap-4 px-6 py-6 sm:px-8">
                  <div className="flex items-center gap-5 sm:gap-8">
                    <span
                      className={`font-display text-lg font-bold sm:text-2xl ${
                        isOpen ? "text-[#FF4D1C]" : "text-[#111111]/40"
                      }`}
                    >
                      {category.number}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold sm:text-2xl">
                        {category.title}
                      </h3>
                      <p
                        className={`mt-0.5 text-xs sm:text-sm ${
                          isOpen ? "text-white/70" : "text-[#5C5C5C]"
                        }`}
                      >
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-300 ${
                      isOpen
                        ? "rotate-45 bg-[#FF4D1C] text-white"
                        : "bg-[#F8F7F4] text-[#111111]"
                    }`}
                  >
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>

                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="border-t border-white/10 px-6 pt-5 pb-7 sm:px-8"
                  >
                    <div className="flex flex-wrap gap-3">
                      {category.skills.map((skill) => (
                        <motion.div
                          key={skill.name}
                          whileHover={{ y: -3, scale: 1.03 }}
                          className="group flex items-center gap-3 rounded-2xl border border-white/12 bg-white/6 px-4 py-3 transition-colors hover:border-[#FF4D1C] hover:bg-[#FF4D1C]/15"
                        >
                          <span className="h-2 w-2 rounded-full bg-[#FF4D1C]" />
                          <span className="font-display text-sm font-bold text-white sm:text-base">
                            {skill.name}
                          </span>
                          {skill.tag && (
                            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white/75">
                              {skill.tag}
                            </span>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
