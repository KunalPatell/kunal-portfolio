"use client";

import { useState } from "react";
import {
  Search,
  BrainCircuit,
  ScanFace,
  Layers,
  Workflow,
  GraduationCap,
  Award,
  Languages,
  MapPin,
  Download,
} from "lucide-react";
import { profile, resume, resumeAction, skillGroups } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";
import { CyberRadar2D } from "@/components/CyberRadar2D";
import { sound } from "@/lib/sound";

const iconMap: Record<string, typeof BrainCircuit> = {
  BrainCircuit,
  ScanFace,
  Layers,
  Workflow,
};

export function Skills() {
  const [filterQuery, setFilterQuery] = useState("");
  const action = resumeAction();

  const education = resume.find((s) => s.title.toLowerCase().includes("education"))?.items || [];
  const certs = resume.find((s) => s.title.toLowerCase().includes("cert"))?.items || [];

  const filteredGroups = skillGroups
    .map((group) => ({
      ...group,
      skills: group.skills.filter(
        (s) =>
          s.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
          (s.tags && s.tags.some((t) => t.toLowerCase().includes(filterQuery.toLowerCase())))
      ),
    }))
    .filter((group) => group.skills.length > 0);

  return (
    <section id="skills" className="section bg-[#050505] border-t border-white/5 relative overflow-hidden">
      <div className="container-px relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 items-center mb-10">
          <div>
            <SectionHeading
              eyebrow="Skills &amp; Credentials"
              title={
                <>
                  Technical <span className="text-[#9ed8ff] drop-shadow-[0_0_8px_rgba(158,216,255,0.4)]">Toolkit</span> &amp; Education
                </>
              }
              description="Production stack organized by domain — showing real years of hands-on work and shipped app counts instead of arbitrary percentage bars."
            />

            {/* Quick Search Tool */}
            <div data-blur-in="subtle" className="w-full sm:w-80 -mt-8">
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
                <input
                  value={filterQuery}
                  onChange={(e) => {
                    setFilterQuery(e.target.value);
                    sound.playHover();
                  }}
                  placeholder="Filter skills (e.g. YOLO, LangGraph)..."
                  className="w-full rounded-xl border border-white/10 bg-[#080a0f] pl-10 pr-4 py-2.5 font-mono text-xs text-white placeholder:text-white/35 focus:border-[#9ed8ff]/40 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div data-blur-in="subtle" className="flex justify-center">
            <CyberRadar2D />
          </div>
        </div>

        {/* Clean grouped skill pill grid (zero subjective % bars) */}
        <div className="grid gap-5 sm:grid-cols-2">
          {filteredGroups.map((group, i) => {
            const Icon = iconMap[group.iconName] || BrainCircuit;
            return (
              <div
                key={group.category}
                data-blur-in
                style={{ transitionDelay: `${i * 70}ms` }}
                className="glass-card p-6 hover:border-[#9ed8ff]/40 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-8 w-8 place-items-center rounded-lg border border-[#9ed8ff]/30 bg-[#9ed8ff]/10 text-[#9ed8ff]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-[#9ed8ff]">
                      {group.category}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] text-white/45 uppercase">
                    {group.skills.length} Skills
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      title={skill.tags?.join(" · ")}
                      className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 font-mono transition-colors hover:border-[#9ed8ff]/35"
                    >
                      <div className="text-xs font-semibold text-white">
                        {skill.name}
                      </div>
                      <div className="mt-0.5 text-[10px] text-white/50">
                        {skill.experience} · <span className="text-[#cfae6e]">{skill.projectsBuilt}+ apps</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Consolidated Credentials Row: Education + Certifications + Languages/Resume */}
        <div className="mt-8 grid gap-5 md:grid-cols-3 border-t border-white/5 pt-8 items-start">
          {/* Education */}
          <div className="glass-card p-5">
            <div className="flex items-center gap-2 mb-4 font-mono text-xs font-semibold uppercase tracking-widest text-[#9ed8ff]">
              <GraduationCap className="h-4 w-4" />
              Education
            </div>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.primary}>
                  <p className="font-mono text-xs font-bold text-white leading-snug">
                    {edu.primary}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-[#cfae6e]">
                    {edu.secondary}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-white/45">
                    {edu.meta}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & Training */}
          <div className="glass-card p-5">
            <div className="flex items-center gap-2 mb-4 font-mono text-xs font-semibold uppercase tracking-widest text-[#9ed8ff]">
              <Award className="h-4 w-4" />
              Core Training
            </div>
            <ul className="space-y-3">
              {certs.map((c) => (
                <li key={c.primary}>
                  <p className="font-mono text-xs font-semibold text-white leading-snug">
                    {c.primary}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-white/50">
                    {c.secondary}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Languages, Base & Direct Resume PDF */}
          <div className="glass-card p-5 space-y-4">
            <div className="flex items-start gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[#9ed8ff]/25 bg-[#9ed8ff]/10 text-[#9ed8ff]">
                <Languages className="h-4 w-4" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-white/45">
                  Languages
                </p>
                <p className="mt-0.5 font-mono text-xs font-semibold text-white">
                  {profile.languages.join(" · ")}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 border-t border-white/5 pt-4">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[#cfae6e]/25 bg-[#cfae6e]/10 text-[#cfae6e]">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-white/45">
                  Location &amp; Mode
                </p>
                <p className="mt-0.5 font-mono text-xs font-semibold text-white">
                  {profile.location} · Remote / Hybrid
                </p>
              </div>
            </div>

            <a
              href={action.href}
              target="_blank"
              rel="noreferrer"
              onClick={() => sound.playClick()}
              className="keep-white mt-2 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-all"
            >
              <Download className="h-3.5 w-3.5" />
              {action.label} (PDF)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

