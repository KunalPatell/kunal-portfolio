"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Sparkles,
  Terminal as TerminalIcon,
  Key,
  Command,
  Volume2,
  VolumeX,
  FileText,
} from "lucide-react";
import { navLinks, profile } from "@/lib/data";
import { cn } from "@/lib/utils";
import { TerminalModal } from "@/components/TerminalModal";
import { APIKeyManager } from "@/components/APIKeyManager";
import { CommandPalette } from "@/components/CommandPalette";
import { ThemeToggle } from "@/components/ThemeToggle";
import { sound } from "@/lib/sound";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [byokOpen, setByokOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    setSoundEnabled(sound.isEnabled());

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    const handleSoundToggled = (e: Event) => {
      const custom = e as CustomEvent<boolean>;
      setSoundEnabled(custom.detail !== undefined ? custom.detail : sound.isEnabled());
    };
    window.addEventListener("sound-toggled", handleSoundToggled);

    // Track active section in viewport for nav underline highlight
    const sectionIds = navLinks.map((l) => l.href.replace("#", ""));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );
    sections.forEach((sec) => observer.observe(sec));

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("sound-toggled", handleSoundToggled);
      observer.disconnect();
    };
  }, []);

  const toggleSound = () => {
    const next = sound.toggle();
    setSoundEnabled(next);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-300",
          scrolled
            ? "border-b border-white/5 bg-[#050505]/85 backdrop-blur-xl"
            : "border-b border-transparent"
        )}
      >
        <nav className="container-px flex h-16 items-center justify-between gap-2 lg:gap-4">
          {/* Logo */}
          <a
            href="#home"
            className="group flex items-center gap-2 font-mono text-sm font-bold shrink-0"
            onClick={() => sound.playClick()}
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg border border-[#9ed8ff]/30 bg-[#9ed8ff]/15 text-[#9ed8ff] font-mono text-xs shadow-[0_0_10px_rgba(158,216,255,0.2)]">
              KP
            </span>
            <span className="hidden text-white/90 sm:block lg:hidden xl:block tracking-wider">
              {profile.name}
            </span>
          </a>

          {/* Navigation Links with active scroll-spy underline */}
          <ul className="hidden items-center gap-0.5 rounded-full border border-white/10 bg-white/5 p-1 backdrop-blur-md lg:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <li key={link.href} className="relative">
                  <a
                    href={link.href}
                    onClick={() => {
                      sound.playHover();
                      setActiveSection(link.href);
                    }}
                    className={cn(
                      "relative block whitespace-nowrap rounded-full px-2 xl:px-2.5 py-1.5 font-mono text-[10px] xl:text-[11px] uppercase tracking-wider transition-all duration-200",
                      isActive
                        ? "text-[#9ed8ff] bg-[#9ed8ff]/10"
                        : "text-white/70 hover:bg-[#9ed8ff]/10 hover:text-[#9ed8ff]"
                    )}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute bottom-0.5 left-2.5 right-2.5 h-[2px] rounded-full bg-[#9ed8ff]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Interactive Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Command Palette Button */}
            <button
              onClick={() => {
                sound.playClick();
                setCmdOpen(true);
              }}
              className="hidden xl:grid 2xl:inline-flex h-8 w-8 2xl:w-auto place-items-center items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 2xl:px-2.5 font-mono text-xs text-white/70 hover:border-[#9ed8ff]/40 hover:text-white transition-all"
              title="Open Command Palette (Ctrl+K)"
            >
              <Command className="h-3.5 w-3.5 text-[#9ed8ff]" />
              <span className="hidden 2xl:inline text-[11px]">Ctrl+K</span>
            </button>

            {/* Theme Toggle (Dark Cyber <-> Blueprint Light) */}
            <ThemeToggle />

            {/* Sound Toggle */}
            <button
              onClick={toggleSound}
              className="hidden xl:grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-white/70 hover:border-[#9ed8ff]/40 hover:text-white transition-all"
              title={soundEnabled ? "Mute Cyber Audio Feedback" : "Enable Cyber Audio Feedback"}
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-white/40" />
              )}
            </button>

            {/* BYOK Key Manager */}
            <button
              onClick={() => {
                sound.playClick();
                setByokOpen(true);
              }}
              className="hidden 2xl:grid h-8 w-8 place-items-center rounded-lg border border-violet-500/30 bg-violet-500/10 text-violet-300 hover:bg-violet-500/20 hover:border-violet-500/50 transition-all"
              title="Add personal API keys (Groq, Gemini, OpenAI) for zero-cost un-throttled AI access"
            >
              <Key className="h-3.5 w-3.5 text-violet-400" />
            </button>

            {/* Terminal CLI */}
            <button
              onClick={() => {
                sound.playClick();
                setTerminalOpen(true);
              }}
              className="hidden xl:grid h-8 w-8 place-items-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 hover:border-emerald-500/50 transition-all"
              title="Open Developer Terminal CLI"
            >
              <TerminalIcon className="h-3.5 w-3.5" />
            </button>

            {/* Direct Resume Button (desktop + mobile) */}
            {profile.resumeAvailable && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => sound.playClick()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 font-mono text-[10px] xl:text-[11px] uppercase tracking-wider text-white/85 hover:border-[#9ed8ff]/40 hover:text-[#9ed8ff] transition-all whitespace-nowrap"
                title="Open Resume PDF"
              >
                <FileText className="h-3.5 w-3.5 text-[#9ed8ff]" />
                <span>Resume</span>
              </a>
            )}

            {/* Ask AI (opens floating drawer) */}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-ask-ai"))}
              className="rounded-lg border border-[#9ed8ff]/30 bg-[#9ed8ff]/10 px-2.5 py-1.5 font-mono text-[10px] xl:text-[11px] uppercase tracking-wider text-[#9ed8ff] hover:bg-[#9ed8ff]/20 hover:border-[#9ed8ff]/50 transition-all shadow-[0_0_10px_rgba(158,216,255,0.15)] flex items-center gap-1.5 whitespace-nowrap"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#9ed8ff] animate-pulse" />
              <span className="hidden sm:inline">Ask AI</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              aria-label="Toggle menu"
              className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 text-white lg:hidden"
              onClick={() => {
                sound.playClick();
                setOpen((v) => !v);
              }}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-white/5 bg-[#050505]/95 backdrop-blur-xl lg:hidden"
            >
              <ul className="container-px flex flex-col py-4 space-y-1">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href;
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => {
                          sound.playClick();
                          setActiveSection(link.href);
                          setOpen(false);
                        }}
                        className={cn(
                          "block rounded-lg px-3 py-2.5 font-mono text-xs uppercase tracking-wider transition-colors",
                          isActive
                            ? "bg-[#9ed8ff]/15 text-[#9ed8ff]"
                            : "text-white/80 hover:bg-[#9ed8ff]/10 hover:text-[#9ed8ff]"
                        )}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
                <li className="pt-2 mt-2 border-t border-white/10 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      setCmdOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-white/80"
                  >
                    <Command className="h-3.5 w-3.5 text-[#9ed8ff]" />
                    Palette
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      setTerminalOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-[11px] text-emerald-400"
                  >
                    <TerminalIcon className="h-3.5 w-3.5" />
                    Terminal
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      setByokOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/30 bg-violet-500/10 px-3 py-1.5 font-mono text-[11px] text-violet-300"
                  >
                    <Key className="h-3.5 w-3.5" />
                    API Keys
                  </button>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modals */}
        <CommandPalette
          isOpen={cmdOpen}
          onClose={() => setCmdOpen(false)}
          onOpenTerminal={() => setTerminalOpen(true)}
          onOpenByok={() => setByokOpen(true)}
        />
        <TerminalModal isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />
        <APIKeyManager isOpen={byokOpen} onClose={() => setByokOpen(false)} />
      </header>
    </>
  );
}
