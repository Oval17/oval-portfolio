"use client";
import { useCallback, useEffect, useState } from "react";
import { VIOLET } from "@/lib/constants";
import StudioNav from "@/components/studio-nav";
import OvalStudioLogo, { type MonolithStage } from "@/components/oval-studio-logo";

const WELCOME_PREFIX = "WELCOME TO";
const GLITCH_CHARS = "▓░█/\\#<>_+*01";
const INTRO_SEEN_KEY = "oval-studio-intro-seen";

let introPlayedInMemory = false;

export function hasSeenStudioIntro() {
  return introPlayedInMemory;
}

function useGlitchDecode(
  target: string,
  active: boolean,
  instant: boolean,
  runKey: number
) {
  const [text, setText] = useState("");

  useEffect(() => {
    if (!active || instant) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const t = setTimeout(() => setText(target), 0);
      return () => clearTimeout(t);
    }

    let frame = 0;
    const totalFrames = target.length * 3;
    const id = setInterval(() => {
      frame += 1;
      const lockedCount = Math.floor(frame / 3);
      const next = target
        .split("")
        .map((ch, idx) => {
          if (ch === " ") return " ";
          if (idx < lockedCount) return ch;
          return GLITCH_CHARS[(frame + idx * 5) % GLITCH_CHARS.length];
        })
        .join("");

      setText(next);
      if (frame >= totalFrames) {
        setText(target);
        clearInterval(id);
      }
    }, 28);

    return () => clearInterval(id);
  }, [target, active, instant, runKey]);

  if (!active) return "";
  if (instant) return target;
  return text;
}

export default function StudioHero({ onRevealed }: { onRevealed?: () => void }) {
  const [instant, setInstant] = useState(() => introPlayedInMemory);
  const [stage, setStage] = useState<MonolithStage>(() =>
    introPlayedInMemory ? "locked" : "idle"
  );
  const [showWelcome, setShowWelcome] = useState(() => introPlayedInMemory);
  const [runKey, setRunKey] = useState(0);

  const decodedPrefix = useGlitchDecode(WELCOME_PREFIX, showWelcome, instant, runKey);

  useEffect(() => {
    if (instant) {
      onRevealed?.();
      return;
    }

    const alreadySeen =
      runKey === 0 &&
      typeof window !== "undefined" &&
      sessionStorage.getItem(INTRO_SEEN_KEY) === "1";

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (alreadySeen || prefersReduced) {
      introPlayedInMemory = true;
      const t = setTimeout(() => {
        setInstant(true);
        setStage("locked");
        setShowWelcome(true);
        onRevealed?.();
      }, 0);
      return () => clearTimeout(t);
    }

    // 1. First monolith glitches in
    const tLeft = setTimeout(() => setStage("left"), 100);
    // 2. Second monolith glitches in after the first settles
    const tRight = setTimeout(() => setStage("right"), 740);
    // 3. Both monoliths lock in & reveal "Welcome to Oval Studio"
    const tLock = setTimeout(() => {
      setStage("locked");
      setShowWelcome(true);
      introPlayedInMemory = true;
      sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    }, 1360);
    // 4. Reveal studio highlights underneath
    const tBody = setTimeout(() => {
      onRevealed?.();
    }, 1620);

    return () => {
      clearTimeout(tLeft);
      clearTimeout(tRight);
      clearTimeout(tLock);
      clearTimeout(tBody);
    };
  }, [instant, runKey, onRevealed]);

  const handleReplay = useCallback(() => {
    setInstant(false);
    setStage("idle");
    setShowWelcome(false);
    setRunKey((k) => k + 1);
  }, []);

  return (
    <div
      className="pt-8 pb-8 flex flex-col items-center text-center"
      style={{ fontFamily: "var(--font-geist-mono)" }}
    >
      {/* ── Twin-monolith cyberpunk glitch logo at the top of the page ── */}
      <OvalStudioLogo
        stage={stage}
        runKey={runKey}
        instant={instant}
        onReplay={handleReplay}
      />

      {/* ── "Welcome to Oval Studio" reveal ── */}
      <div
        className="mt-6 min-h-[78px] flex flex-col items-center justify-center"
        style={{
          opacity: showWelcome ? 1 : 0,
          transition: instant ? "none" : "opacity 0.25s ease",
        }}
      >
        {showWelcome && (
          <h1 className="m-0 flex flex-col items-center">
            <span
              className="text-xs sm:text-sm uppercase tracking-[0.32em] mb-3"
              style={{
                color: "var(--text-2)",
                fontFamily: "var(--font-geist-mono)",
              }}
            >
              {decodedPrefix}
            </span>
            <span
              className={instant ? "studio-title" : "studio-title-welcome"}
              style={{
                color: VIOLET,
                fontSize: "clamp(18px, 5vw, 40px)",
                letterSpacing: "0.12em",
                lineHeight: 1.4,
                fontFamily: "var(--font-press-start)",
                fontWeight: 400,
              }}
            >
              OVAL STUDIO
            </span>
          </h1>
        )}
      </div>

      {/* ── Studio navigation dock ── */}
      <div
        className="mt-5"
        style={{
          opacity: showWelcome ? 1 : 0,
          transform: showWelcome ? "translateY(0)" : "translateY(8px)",
          transition: instant
            ? "none"
            : "opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s",
        }}
      >
        <StudioNav />
      </div>
    </div>
  );
}
