"use client";

import { useState } from "react";
import {
  GitBranch,
  Github,
  ExternalLink,
  Copy,
  Check,
  Terminal as TerminalIcon,
  Box,
  ArrowUpRight,
} from "lucide-react";
import { openSourceSpotlight } from "@/lib/data";
import { SectionHeading } from "@/components/SectionHeading";
import { sound } from "@/lib/sound";

export function OpenSourceSpotlight() {
  const [activeCmdId, setActiveCmdId] = useState(openSourceSpotlight.commands[0].id);
  const [copied, setCopied] = useState(false);

  const activeCmd =
    openSourceSpotlight.commands.find((c) => c.id === activeCmdId) ||
    openSourceSpotlight.commands[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCmd.command);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = activeCmd.command;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    sound.playSuccess();
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="open-source"
      className="section bg-[#050505] border-t border-white/5 relative overflow-hidden"
    >
      <div className="container-px relative z-10">
        <div className="grid gap-10 lg:grid-cols-12 items-center">
          {/* Left narrative column */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow={openSourceSpotlight.eyebrow}
              title={
                <>
                  <span className="text-[#9ed8ff] drop-shadow-[0_0_8px_rgba(158,216,255,0.4)]">
                    Rakshak AI
                  </span>{" "}
                  &amp; Live ML Spaces
                </>
              }
            />

            <div className="space-y-4 text-sm leading-relaxed text-white/75 -mt-8">
              {openSourceSpotlight.description.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={openSourceSpotlight.githubUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => sound.playClick()}
                className="keep-white inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-all shadow-lg shadow-blue-600/20"
              >
                <Github className="h-4 w-4" />
                View on GitHub
              </a>
              <a
                href={openSourceSpotlight.huggingFaceUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => sound.playClick()}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-white/85 hover:border-[#9ed8ff]/40 hover:text-[#9ed8ff] transition-all"
              >
                <Box className="h-4 w-4 text-[#cfae6e]" />
                Hugging Face Profile
              </a>
            </div>

            {/* Compact direct links to live Hugging Face Spaces (details live in Projects above) */}
            <div className="mt-6 flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="text-white/50 uppercase text-[10px] tracking-wider mr-1">
                Live Spaces:
              </span>
              {openSourceSpotlight.spaces.map((space) => (
                <a
                  key={space.title}
                  href={space.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => sound.playClick()}
                  className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-white/80 hover:border-[#9ed8ff]/40 hover:text-[#9ed8ff] transition-colors"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {space.title}
                  <ArrowUpRight className="h-3 w-3 opacity-70" />
                </a>
              ))}
            </div>
          </div>

          {/* Right dark CLI terminal snippet card (stays dark in light mode too) */}
          <div data-blur-in className="lg:col-span-6 blueprint-frame">
            <span className="blueprint-crosshair -top-[5px] -left-[5px]" aria-hidden="true" />
            <span className="blueprint-crosshair -bottom-[5px] -right-[5px]" aria-hidden="true" />

            <div className="cli-terminal rounded-2xl overflow-hidden">
              {/* Terminal header bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700/60 bg-slate-900/90 px-4 py-3">
                <div className="flex items-center gap-2 font-mono text-[11px] text-slate-300">
                  <TerminalIcon className="h-3.5 w-3.5 text-sky-400" />
                  <span>{activeCmd.caption}</span>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-600/70 bg-slate-800/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-200 hover:border-sky-400/60 hover:text-sky-300 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-cyan-300" />
                      <span className="text-cyan-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* Command switcher tabs */}
              <div className="flex items-center gap-1.5 border-b border-slate-800/90 bg-slate-950/60 px-4 py-2">
                {openSourceSpotlight.commands.map((cmd) => {
                  const isActive = cmd.id === activeCmd.id;
                  return (
                    <button
                      key={cmd.id}
                      type="button"
                      onClick={() => {
                        setActiveCmdId(cmd.id);
                        setCopied(false);
                        sound.playHover();
                      }}
                      className={`rounded-md px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                        isActive
                          ? "bg-sky-500/20 text-sky-300 border border-sky-400/40"
                          : "text-slate-400 hover:text-slate-200 border border-transparent"
                      }`}
                    >
                      {cmd.label}
                    </button>
                  );
                })}
              </div>

              {/* Command snippet */}
              <div className="p-5 sm:p-6 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto">
                <div className="flex items-start gap-2.5 text-slate-100 whitespace-pre-wrap break-all">
                  <span className="text-cyan-400 select-none shrink-0">$</span>
                  <span>
                    {activeCmd.command}
                    <span
                      className="inline-block ml-1.5 h-4 w-2 align-middle bg-cyan-400/90 animate-pulse"
                      aria-hidden="true"
                    />
                  </span>
                </div>
                <p className="mt-4 text-[11px] text-slate-400 flex items-center gap-2">
                  <GitBranch className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  MIT / Open-Source · FastAPI, LangGraph, YOLOv8 &amp; Next.js 15
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
