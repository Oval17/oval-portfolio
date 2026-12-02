"use client";

const LEFT_MONOLITH_PATH =
  "M 100 10 L 15.5 131.6 Q 9.7 140 18.5 146.9 L 100 210 Z";
const RIGHT_MONOLITH_PATH =
  "M 120 10 L 204.5 131.6 Q 210.3 140 201.5 146.9 L 120 210 Z";

const LEFT_COLOR = "#dcd1fe";
const RIGHT_COLOR = "#8863fb";
const CYAN_GLITCH = "#00ffe5";
const MAGENTA_GLITCH = "#ff2d94";

export type MonolithStage = "idle" | "left" | "right" | "locked";

interface OvalStudioLogoProps {
  stage: MonolithStage;
  runKey: number;
  instant?: boolean;
  onReplay?: () => void;
}

function MonolithLayer({
  path,
  fill,
  className = "",
  shadow,
}: {
  path: string;
  fill: string;
  className?: string;
  shadow?: string;
}) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 flex items-center justify-center ${className}`}
    >
      <svg
        viewBox="0 0 220 220"
        width={116}
        height={116}
        className="overflow-visible"
        aria-hidden="true"
      >
        <path d={path} fill={fill} style={shadow ? { filter: shadow } : undefined} />
      </svg>
    </div>
  );
}

export default function OvalStudioLogo({
  stage,
  runKey,
  instant = false,
  onReplay,
}: OvalStudioLogoProps) {
  const showLeft = instant || stage === "left" || stage === "right" || stage === "locked";
  const showRight = instant || stage === "right" || stage === "locked";
  const isLocked = instant || stage === "locked";

  return (
    <button
      type="button"
      onClick={onReplay}
      aria-label="Oval Studio logo — click to replay glitch entrance"
      title="Click to replay monolith glitch"
      className="group relative inline-flex items-center justify-center focus:outline-none cursor-pointer"
      style={{
        width: "136px",
        height: "136px",
        background: "transparent",
        border: "none",
        padding: 0,
      }}
    >
      {/* Ambient cyberpunk aura behind the twin monoliths */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(136, 99, 251, 0.28) 0%, rgba(148, 97, 247, 0.1) 45%, transparent 72%)",
          opacity: isLocked ? 1 : showLeft ? 0.45 : 0,
          filter: "blur(10px)",
          transform: isLocked ? "scale(1.18)" : "scale(0.95)",
          transition: instant ? "none" : "opacity 0.6s ease, transform 0.6s ease",
        }}
      />

      {/* Horizontal cyber scanline sweeping during monolith boot */}
      {!instant && showLeft && !isLocked && (
        <span
          key={`scan-${runKey}-${stage}`}
          aria-hidden="true"
          className="monolith-scan-sweep pointer-events-none absolute left-1 right-1 h-[2px] z-20"
          style={{
            background:
              "linear-gradient(90deg, transparent, #00ffe5 25%, #9461f7 50%, #ff2d94 75%, transparent)",
            boxShadow: "0 0 12px rgba(0, 255, 229, 0.7)",
          }}
        />
      )}

      {/* Subtle cyber corner brackets framing the monolith stage */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-1"
        style={{
          opacity: showLeft ? 0.45 : 0,
          transition: instant ? "none" : "opacity 0.5s ease",
        }}
      >
        <span
          className="absolute top-0 left-0 w-2.5 h-2.5"
          style={{
            borderTop: "1px solid #9461f7",
            borderLeft: "1px solid #9461f7",
          }}
        />
        <span
          className="absolute top-0 right-0 w-2.5 h-2.5"
          style={{
            borderTop: "1px solid #9461f7",
            borderRight: "1px solid #9461f7",
          }}
        />
        <span
          className="absolute bottom-0 left-0 w-2.5 h-2.5"
          style={{
            borderBottom: "1px solid #9461f7",
            borderLeft: "1px solid #9461f7",
          }}
        />
        <span
          className="absolute bottom-0 right-0 w-2.5 h-2.5"
          style={{
            borderBottom: "1px solid #9461f7",
            borderRight: "1px solid #9461f7",
          }}
        />
      </span>

      {/* Twin-monolith stage faithful to oval-lab.png */}
      <div
        key={`logo-${runKey}`}
        className={[
          "relative w-[116px] h-[116px] transition-transform duration-300 group-hover:scale-105",
          isLocked ? "monolith-stage-idle" : "",
        ].join(" ")}
        role="img"
        aria-label="Oval Studio twin monolith emblem"
      >
        {/* ── Monolith 1: Left Lavender Block (#dcd1fe) ── */}
        {showLeft && (
          <>
            {!instant && (
              <>
                <MonolithLayer
                  path={LEFT_MONOLITH_PATH}
                  fill={CYAN_GLITCH}
                  className="monolith-ghost-cyan"
                />
                <MonolithLayer
                  path={LEFT_MONOLITH_PATH}
                  fill={MAGENTA_GLITCH}
                  className="monolith-ghost-magenta"
                />
              </>
            )}
            <MonolithLayer
              path={LEFT_MONOLITH_PATH}
              fill={LEFT_COLOR}
              className={instant ? "" : "monolith-left-in"}
              shadow="drop-shadow(0 0 10px rgba(136, 99, 251, 0.3))"
            />
          </>
        )}

        {/* ── Monolith 2: Right Electric-Violet Block (#8863fb) ── */}
        {showRight && (
          <>
            {!instant && (
              <>
                <MonolithLayer
                  path={RIGHT_MONOLITH_PATH}
                  fill={CYAN_GLITCH}
                  className="monolith-ghost-cyan"
                />
                <MonolithLayer
                  path={RIGHT_MONOLITH_PATH}
                  fill={MAGENTA_GLITCH}
                  className="monolith-ghost-magenta"
                />
              </>
            )}
            <MonolithLayer
              path={RIGHT_MONOLITH_PATH}
              fill={RIGHT_COLOR}
              className={instant ? "" : "monolith-right-in"}
              shadow="drop-shadow(0 0 14px rgba(136, 99, 251, 0.5))"
            />
          </>
        )}

        {/* ── Center energy rift flash when both monoliths lock in ── */}
        {!instant && isLocked && (
          <div
            aria-hidden="true"
            className="monolith-rift-pulse pointer-events-none absolute top-1 bottom-1 left-1/2 -translate-x-1/2 w-[2px] rounded-full"
            style={{
              background:
                "linear-gradient(180deg, transparent, #00ffe5 30%, #9461f7 55%, #ff2d94 80%, transparent)",
              boxShadow: "0 0 10px rgba(148, 97, 247, 0.9)",
            }}
          />
        )}
      </div>
    </button>
  );
}
