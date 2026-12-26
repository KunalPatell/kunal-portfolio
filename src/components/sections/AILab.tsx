"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  FileCheck2,
  CheckCircle2,
  Download,
  Mail,
  RefreshCw,
  Layers,
  Zap,
  Scan,
  Play,
  RotateCcw,
  Cpu,
} from "lucide-react";
import { atsPresets, profile } from "@/lib/data";
import { analyzeJobDescription, AtsMatchResult } from "@/lib/api";
import { SectionHeading } from "@/components/SectionHeading";
import { sound } from "@/lib/sound";

type LabTab = "ats" | "sandbox";
type SimulationMode = "yolo_defect" | "face_biometrics" | "agent_trace";

export function AILab() {
  const [activeTab, setActiveTab] = useState<LabTab>("ats");

  // ATS Matcher state
  const [jobText, setJobText] = useState(atsPresets[0].text);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AtsMatchResult | null>(() =>
    analyzeJobDescription(atsPresets[0].text)
  );

  // Vision & Agent Sandbox state
  const [mode, setMode] = useState<SimulationMode>("yolo_defect");
  const [isRunning, setIsRunning] = useState(false);
  const [step, setStep] = useState(3);

  const handleAnalyze = () => {
    if (!jobText.trim()) return;
    setIsAnalyzing(true);
    sound.playScan();
    setTimeout(() => {
      setResult(analyzeJobDescription(jobText));
      setIsAnalyzing(false);
      sound.playSuccess();
    }, 500);
  };

  const loadPreset = (text: string) => {
    setJobText(text);
    sound.playClick();
    setIsAnalyzing(true);
    setTimeout(() => {
      setResult(analyzeJobDescription(text));
      setIsAnalyzing(false);
      sound.playSuccess();
    }, 350);
  };

  const startSimulation = (selectedMode: SimulationMode) => {
    setMode(selectedMode);
    setIsRunning(true);
    setStep(0);
    sound.playScan();

    const interval = setInterval(() => {
      setStep((prev) => {
        if (prev >= 3) {
          clearInterval(interval);
          setIsRunning(false);
          sound.playSuccess();
          return 3;
        }
        sound.playHover();
        return prev + 1;
      });
    }, 650);
  };

  return (
    <section id="ai-lab" className="section bg-[#050505] border-t border-white/5 relative overflow-hidden">
      <div className="container-px relative z-10">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
          <SectionHeading
            eyebrow="Interactive AI Lab"
            title={
              <>
                Test <span className="text-[#9ed8ff] drop-shadow-[0_0_8px_rgba(158,216,255,0.4)]">ATS Fit</span> &amp; Live Pipelines
              </>
            }
            description="Both interactive tools combined in one compact workspace — evaluate any job description or run simulated YOLOv8, biometrics, and LangGraph agent traces."
          />

          <div className="mb-14 inline-flex rounded-xl border border-white/10 bg-white/[0.03] p-1 font-mono text-xs">
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setActiveTab("ats");
              }}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 uppercase tracking-wider transition-all ${
                activeTab === "ats"
                  ? "bg-[#9ed8ff]/15 text-[#9ed8ff] border border-[#9ed8ff]/40"
                  : "text-white/60 hover:text-white border border-transparent"
              }`}
            >
              <FileCheck2 className="h-3.5 w-3.5" />
              ATS Matcher
            </button>
            <button
              type="button"
              onClick={() => {
                sound.playClick();
                setActiveTab("sandbox");
              }}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 uppercase tracking-wider transition-all ${
                activeTab === "sandbox"
                  ? "bg-[#9ed8ff]/15 text-[#9ed8ff] border border-[#9ed8ff]/40"
                  : "text-white/60 hover:text-white border border-transparent"
              }`}
            >
              <Cpu className="h-3.5 w-3.5" />
              Pipeline Sandbox
            </button>
          </div>
        </div>

        {/* TAB 1: ATS MATCHER */}
        {activeTab === "ats" && (
          <div>
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-widest text-white/45 mr-1">
                Role Presets:
              </span>
              {atsPresets.map((p) => (
                <button
                  key={p.title}
                  type="button"
                  onClick={() => loadPreset(p.text)}
                  className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-1.5 font-mono text-[11px] text-white/75 transition-all hover:border-[#9ed8ff]/40 hover:bg-[#9ed8ff]/10 hover:text-white"
                >
                  {p.title}
                </button>
              ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-12 items-start">
              <div className="lg:col-span-6 glass-card p-5 sm:p-6">
                <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
                  <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-white">
                    <FileCheck2 className="h-4 w-4 text-[#9ed8ff]" />
                    Job Description / Requirements
                  </span>
                  <span className="font-mono text-[10px] text-white/40">
                    {jobText.length} chars
                  </span>
                </div>

                <textarea
                  value={jobText}
                  onChange={(e) => setJobText(e.target.value)}
                  placeholder="Paste Job Description requirements here..."
                  rows={8}
                  className="w-full rounded-xl border border-white/10 bg-[#080a0f] p-4 font-mono text-xs text-white/90 placeholder:text-white/30 focus:border-[#9ed8ff]/40 focus:outline-none resize-none leading-relaxed"
                />

                <div className="mt-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setJobText("")}
                    className="font-mono text-[11px] text-white/50 hover:text-white transition-colors"
                  >
                    Clear input
                  </button>
                  <button
                    type="button"
                    onClick={handleAnalyze}
                    disabled={isAnalyzing || !jobText.trim()}
                    className="keep-white inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-all disabled:opacity-40"
                  >
                    {isAnalyzing ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        Scanning...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4" />
                        Analyze Match
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 glass-card p-5 sm:p-6">
                {result ? (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-4">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-white/45">
                          ATS Match Confidence
                        </span>
                        <div className="mt-1 flex items-baseline gap-2">
                          <span className="font-display text-3xl sm:text-4xl font-bold text-[#cfae6e]">
                            {result.score}%
                          </span>
                          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-400">
                            {result.grade}
                          </span>
                        </div>
                      </div>
                      <div className="w-32">
                        <div className="h-2 w-full rounded-full bg-white/5 overflow-hidden border border-white/10 p-0.5">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${result.score}%` }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="h-full rounded-full bg-gradient-to-r from-[#cfae6e] via-[#9ed8ff] to-emerald-400"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#9ed8ff] mb-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                        Matched Competencies ({result.matchedSkills.length})
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {result.matchedSkills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] text-emerald-400"
                          >
                            ✓ {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#9ed8ff] mb-2">
                        <Layers className="h-3.5 w-3.5" />
                        Relevant Production Projects
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {result.relevantProjects.map((proj) => (
                          <span
                            key={proj}
                            className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-white/90"
                          >
                            {proj}
                          </span>
                        ))}
                      </div>
                    </div>

                    {result.bonusSkills.length > 0 && (
                      <div>
                        <h4 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#cfae6e] mb-2">
                          <Zap className="h-3.5 w-3.5" />
                          Bonus Competencies
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {result.bonusSkills.map((b) => (
                            <span
                              key={b}
                              className="rounded-md border border-[#cfae6e]/25 bg-[#cfae6e]/10 px-2 py-0.5 font-mono text-[10px] text-[#cfae6e]"
                            >
                              + {b}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3 text-xs font-mono text-white/80 leading-relaxed">
                      <span className="text-[10px] uppercase tracking-widest text-muted block mb-1">
                        {"//"} Evaluation Summary
                      </span>
                      {result.verdict}
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href={profile.resumeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-[#9ed8ff]/40 bg-[#9ed8ff]/10 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-[#9ed8ff] hover:bg-[#9ed8ff]/20 transition-all"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Resume PDF
                      </a>
                      <a
                        href={`mailto:${profile.email}?subject=Interview%20Invitation%20-%20Kunal%20Patel`}
                        className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-white hover:border-[#9ed8ff]/40 transition-all"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Interview Kunal
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="py-16 text-center text-xs text-white/45 font-mono">
                    Click &quot;Analyze Match&quot; to inspect role compatibility.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: VISION & MULTI-AGENT PIPELINE SANDBOX */}
        {activeTab === "sandbox" && (
          <div>
            <div className="mb-5 flex flex-wrap gap-2">
              {[
                { id: "yolo_defect" as const, label: "YOLOv8 Defect Scanner" },
                { id: "face_biometrics" as const, label: "Face Biometrics & PPE" },
                { id: "agent_trace" as const, label: "LangGraph Agent Trace" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => startSimulation(tab.id)}
                  className={`rounded-xl border px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider transition-all flex items-center gap-2 ${
                    mode === tab.id
                      ? "border-[#9ed8ff]/50 bg-[#9ed8ff]/10 text-[#9ed8ff]"
                      : "border-white/10 bg-white/[0.02] text-white/60 hover:text-white"
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="cli-terminal rounded-2xl p-6 sm:p-7 font-mono">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/60 pb-4 mb-5">
                <div className="flex items-center gap-2.5 text-xs uppercase tracking-wider text-slate-200">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  Interactive Pipeline Simulation
                  <span className="rounded bg-slate-800 border border-slate-700 px-2 py-0.5 text-[9px] text-slate-400 normal-case">
                    Client demo
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => startSimulation(mode)}
                  disabled={isRunning}
                  className="inline-flex items-center gap-2 rounded-lg border border-sky-400/40 bg-sky-500/15 px-3 py-1.5 text-[11px] text-sky-300 hover:bg-sky-500/25 disabled:opacity-40 transition-all"
                >
                  {isRunning ? (
                    <>
                      <RotateCcw className="h-3.5 w-3.5 animate-spin" /> Running...
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" /> Re-Run Pipeline
                    </>
                  )}
                </button>
              </div>

              {mode === "yolo_defect" && (
                <div className="grid gap-6 lg:grid-cols-12 items-center">
                  <div className="lg:col-span-7 relative rounded-xl border border-slate-700/70 bg-slate-950/70 p-6 h-56 flex flex-col justify-center items-center overflow-hidden">
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:24px_24px]" />
                    <motion.div
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: step >= 1 ? 1 : 0, scale: step >= 1 ? 1 : 0.85 }}
                      className="absolute top-8 left-8 sm:left-14 border-2 border-amber-400 bg-amber-400/10 p-2 rounded text-[10px] text-amber-300 font-bold"
                    >
                      [Wall Crack #01] 96.4%
                      <div className="text-[8px] font-normal text-amber-200">Class-B Structural</div>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: step >= 2 ? 1 : 0, scale: step >= 2 ? 1 : 0.85 }}
                      className="absolute bottom-8 right-8 sm:right-14 border-2 border-red-500 bg-red-500/10 p-2 rounded text-[10px] text-red-300 font-bold"
                    >
                      [Pipe Leak #03] 98.1%
                      <div className="text-[8px] font-normal text-red-200">High Hydraulic</div>
                    </motion.div>
                    {isRunning && (
                      <motion.div
                        animate={{ y: [-90, 90, -90] }}
                        transition={{ repeat: Infinity, duration: 1.4, ease: "linear" }}
                        className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-sky-400 to-transparent"
                      />
                    )}
                    <div className="text-center z-10 text-slate-400 text-xs">
                      {step === 0 && "Initializing PyTorch YOLOv8 Tensor..."}
                      {step === 1 && "Detected 1 structural surface crack..."}
                      {step === 2 && "Detected 1 hydraulic pipe anomaly..."}
                      {step >= 3 && "✓ Frame scan completed · BOQ concrete metrics ready."}
                    </div>
                  </div>
                  <div className="lg:col-span-5 space-y-2.5 text-xs">
                    <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                      <span className="text-[10px] text-slate-400 uppercase block mb-0.5">Model</span>
                      <span className="text-slate-100 font-semibold">YOLOv8 best.pt (10-Class Weights)</span>
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                      <span className="text-[10px] text-slate-400 uppercase block mb-0.5">Latency</span>
                      <span className="text-emerald-400 font-semibold">45.2ms / frame (CUDA / ONNX)</span>
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                      <span className="text-[10px] text-slate-400 uppercase block mb-0.5">Output</span>
                      <span className="text-amber-300 font-semibold">IS-456 BOQ Steel &amp; Concrete Estimator</span>
                    </div>
                  </div>
                </div>
              )}

              {mode === "face_biometrics" && (
                <div className="grid gap-6 lg:grid-cols-12 items-center">
                  <div className="lg:col-span-7 rounded-xl border border-slate-700/70 bg-slate-950/70 p-6 h-56 flex flex-col justify-center items-center">
                    <div className="relative grid place-items-center w-32 h-32 rounded-full border border-emerald-500/50 bg-emerald-500/10">
                      <Scan className="h-14 w-14 text-emerald-400 animate-pulse" />
                      <span className="absolute bottom-2 rounded bg-emerald-500/20 px-2 py-0.5 text-[9px] text-emerald-300">
                        512-D MATCH
                      </span>
                    </div>
                    <p className="mt-3 text-xs text-slate-300">
                      {step >= 2 ? "Identity Verified · Match Confidence 99.4%" : "Extracting Facial Embeddings..."}
                    </p>
                  </div>
                  <div className="lg:col-span-5 space-y-2.5 text-xs">
                    <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                      <span className="text-[10px] text-slate-400 uppercase block mb-0.5">PPE Compliance</span>
                      <span className="text-emerald-400 font-semibold">✓ Safety Mask Compliant (98.5%)</span>
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                      <span className="text-[10px] text-slate-400 uppercase block mb-0.5">Search Time</span>
                      <span className="text-sky-300 font-semibold">35ms Cosine Similarity</span>
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                      <span className="text-[10px] text-slate-400 uppercase block mb-0.5">Platform</span>
                      <span className="text-slate-100 font-semibold">Rakshak AI Public Safety Station</span>
                    </div>
                  </div>
                </div>
              )}

              {mode === "agent_trace" && (
                <div className="space-y-2.5 text-xs bg-slate-950/70 p-5 rounded-xl border border-slate-800 h-56 overflow-y-auto">
                  <div className="text-sky-300">[0.00s] &gt; INBOUND EVENT: Customer Webhook Trigger received.</div>
                  {step >= 1 && (
                    <div className="text-slate-200">[0.24s] &gt; ROUTER AGENT: Dispatched payload to LangGraph qualification DAG.</div>
                  )}
                  {step >= 2 && (
                    <div className="text-amber-300">[0.58s] &gt; VECTOR RAG: ChromaDB retrieved 4 historical customer interactions.</div>
                  )}
                  {step >= 3 && (
                    <div className="text-emerald-400">[0.95s] &gt; AGENT ACTION: Lead scored 94/100 → Calendar invite sent via n8n.</div>
                  )}
                  {step >= 3 && (
                    <div className="text-slate-500 text-[10px] pt-2">{"//"} EXECUTION FINISHED · Status 200 OK · Latency: 950ms</div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
