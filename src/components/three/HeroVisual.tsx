"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });

/** Static composition shown before the scene loads, when WebGL is
 * unavailable, or when the user prefers reduced motion. */
function StaticFallback() {
  return (
    <div className="absolute inset-0" aria-hidden>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_75%,rgba(168,134,81,0.16),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(60,23,27,0.35),transparent_60%)]" />
      <div className="absolute bottom-[12%] left-1/2 h-40 w-[26rem] max-w-[80vw] -translate-x-1/2 rounded-[50%] bg-ivory/5 blur-2xl" />
    </div>
  );
}

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function HeroVisual({ triggerSelector }: { triggerSelector: string }) {
  const [mode, setMode] = useState<"pending" | "webgl" | "static">("pending");

  useEffect(() => {
    // Defer the decision briefly so text and the reservation CTA always
    // paint before any 3D work begins.
    const timer = window.setTimeout(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setMode(reduced || !supportsWebGL() ? "static" : "webgl");
    }, 400);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <StaticFallback />
      {mode === "webgl" && <HeroCanvas triggerSelector={triggerSelector} />}
    </>
  );
}
