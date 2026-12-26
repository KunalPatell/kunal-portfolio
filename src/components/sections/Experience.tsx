"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  Calendar,
  Building2,
  TrendingUp,
  ChevronDown,
  ChevronsDownUp,
  ChevronsUpDown,
} from "lucide-react";
import { experiences } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";
import { sound } from "@/lib/sound";

const HIGHLIGHT_REGEX =
  /(\b(?:FastAPI|REST APIs?|Python|n8n|OpenAI|Groq|Make|Zapier|OCR\/NLP|JSON|D1|35%|22%|~40%|120\+|5,000\+|99\.8%|7\+)\b)/g;

function renderHighlighted(text: string) {
  const parts = text.split(HIGHLIGHT_REGEX);
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <strong key={idx} className="font-semibold text-white">
        {part}
      </strong>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
}

export function Experience() {
  const [expanded, setExpanded] = useState<Record<number, boolean>>(() =>
    experiences.reduce<Record<number, boolean>>((acc, _, idx) => {
      acc[idx] = true;
      return acc;
    }, {})
  );

  const allExpanded = experiences.every((_, idx) => expanded[idx]);

  const toggleAll = () => {
    sound.playClick();
    const nextState = !allExpanded;
    setExpanded(
      experiences.reduce<Record<number, boolean>>((acc, _, idx) => {
        acc[idx] = nextState;
        return acc;
      }, {})
    );
  };

  const toggleRole = (idx: number) => {
    sound.playHover();
    setExpanded((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section id="experience" className="section bg-[#050505] border-t border-white/5 relative">
      <div className="container-px relative z-10">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-2">
          <SectionHeading
            eyebrow="Career Trajectory"
            title={
              <>
                Applied <span className="text-[#9ed8ff] drop-shadow-[0_0_8px_rgba(158,216,255,0.4)]">AI Engineering</span> Experience
              </>
            }
            description="Proven industry track record building AI game engines, enterprise automation backends, and high-throughput production data pipelines."
          />

          <button
            type="button"
            onClick={toggleAll}
            className="mb-14 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-white/75 hover:border-[#9ed8ff]/40 hover:text-[#9ed8ff] transition-all"
          >
            {allExpanded ? (
              <>
                <ChevronsDownUp className="h-3.5 w-3.5 text-[#9ed8ff]" />
                Collapse all roles
              </>
            ) : (
              <>
                <ChevronsUpDown className="h-3.5 w-3.5 text-[#9ed8ff]" />
                Expand all roles
              </>
            )}
          </button>
        </div>

        <div className="relative ml-4 md:ml-8 border-l border-white/10 pl-6 md:pl-10 space-y-6">
          {/* Vertical glowing timeline bar */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute left-0 top-0 w-[2px] bg-gradient-to-b from-[#cfae6e] via-[#9ed8ff] to-[#38bdf8] shadow-[0_0_12px_rgba(158,216,255,0.6)]"
          />

          {experiences.map((exp, i) => {
            const isOpen = Boolean(expanded[i]);
            const isCurrent = exp.isCurrent || exp.period.toLowerCase().includes("present");

            return (
              <motion.div
                key={exp.role + exp.company}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative"
              >
                {/* Glowing timeline node */}
                <span className="absolute -left-[35px] md:-left-[51px] top-4 grid h-7 w-7 md:h-8 md:w-8 place-items-center rounded-full border border-[#9ed8ff]/50 bg-[#080a0f] text-[#9ed8ff] shadow-[0_0_12px_rgba(158,216,255,0.5)] transition-all duration-300 hover:scale-110 hover:border-[#9ed8ff]">
                  <Briefcase className="h-3.5 w-3.5" />
                </span>

                {/* Collapsible Experience Card */}
                <div className="glass-card hover:border-[#9ed8ff]/40 transition-all duration-300 group">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleRole(i)}
                    className="w-full text-left p-5 sm:p-6 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-mono text-base font-bold uppercase tracking-wider text-white group-hover:text-[#9ed8ff] transition-colors">
                          {exp.role}
                        </h3>
                        {isCurrent && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            Current
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex items-center gap-2 text-xs font-mono text-[#cfae6e]">
                        <Building2 className="h-3.5 w-3.5 text-[#cfae6e]/70" />
                        <span>{exp.company}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                      {exp.metrics && (
                        <span className="rounded-full bg-[#cfae6e]/10 border border-[#cfae6e]/20 px-3 py-1 text-[11px] text-[#cfae6e] font-semibold flex items-center gap-1">
                          <TrendingUp className="h-3 w-3" /> {exp.metrics}
                        </span>
                      )}
                      <span className="flex items-center gap-1.5 text-white/70 bg-white/5 px-3 py-1 rounded-full border border-white/10 text-[11px]">
                        <Calendar className="h-3 w-3 text-[#9ed8ff]" />
                        <span>{exp.period}</span>
                      </span>
                      <span
                        className={`grid h-7 w-7 place-items-center rounded-lg border border-white/10 bg-white/5 text-white/60 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#9ed8ff]" : ""
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <ul className="border-t border-white/5 px-5 sm:px-6 pb-6 pt-4 space-y-2.5">
                          {exp.highlights.map((h) => (
                            <li
                              key={h}
                              className="flex items-start gap-2.5 text-xs leading-relaxed text-white/75"
                            >
                              <span className="text-[#9ed8ff] font-mono mt-0.5 shrink-0">▸</span>
                              <span>{renderHighlighted(h)}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

