"use client";

import { useEffect, useState } from "react";
import { identity } from "@/data/portfolio";

const DISPLAY_MS = 1500;
const EXIT_MS = 450;

type Phase = "visible" | "exit" | "done";

export function IntroSplash() {
  const [phase, setPhase] = useState<Phase>("visible");
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const displayTimer = window.setTimeout(
      () => setPhase("exit"),
      reducedMotion ? 100 : DISPLAY_MS
    );
    return () => window.clearTimeout(displayTimer);
  }, [reducedMotion]);

  useEffect(() => {
    if (phase !== "exit") return;
    const exitTimer = window.setTimeout(
      () => setPhase("done"),
      reducedMotion ? 100 : EXIT_MS
    );
    return () => window.clearTimeout(exitTimer);
  }, [phase, reducedMotion]);

  useEffect(() => {
    if (phase !== "done") return;
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
    window.scrollTo(0, 0);
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background px-5 transition-opacity duration-500 ease-out ${
        phase === "exit" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="text-center">
        <h1 className="intro-name text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {identity.name}
        </h1>
        <div className="intro-divider mx-auto mt-5 h-px w-16 bg-accent" />
        <p className="intro-title mt-4 text-sm font-medium tracking-wide text-muted sm:text-base">
          {identity.title}
        </p>
      </div>
    </div>
  );
}
