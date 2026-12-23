"use client";

export default function TechBackdrop({ variant = "light" }: { variant?: "light" | "dark" }) {
  const isDark = variant === "dark";
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle animated engineering grid */}
      <div
        className={`absolute inset-0 ${
          isDark ? "opacity-[0.14]" : "opacity-[0.45]"
        }`}
        style={{
          backgroundImage: isDark
            ? "linear-gradient(to right, rgba(56,189,248,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.18) 1px, transparent 1px)"
            : "linear-gradient(to right, rgba(27,63,158,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(27,63,158,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 45%, #000 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 45%, #000 40%, transparent 100%)",
        }}
      />

      {/* Floating ambient glows */}
      <div
        className="absolute -top-24 -left-24 h-80 w-80 rounded-full blur-3xl animate-[driftSlow_14s_ease-in-out_infinite]"
        style={{
          background: isDark
            ? "radial-gradient(circle, rgba(14,165,233,0.22), transparent 70%)"
            : "radial-gradient(circle, rgba(59,130,246,0.14), transparent 70%)",
        }}
      />
      <div
        className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full blur-3xl animate-[driftSlow_18s_ease-in-out_infinite_reverse]"
        style={{
          background: isDark
            ? "radial-gradient(circle, rgba(245,154,35,0.18), transparent 70%)"
            : "radial-gradient(circle, rgba(245,154,35,0.12), transparent 70%)",
        }}
      />

      {/* Animated SVG circuit / signal traces */}
      <svg
        viewBox="0 0 1200 400"
        preserveAspectRatio="none"
        className={`absolute inset-x-0 top-0 h-full w-full ${
          isDark ? "opacity-25" : "opacity-35"
        }`}
      >
        <defs>
          <linearGradient id={`trace-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={isDark ? "#38bdf8" : "#2563eb"} stopOpacity="0" />
            <stop offset="50%" stopColor={isDark ? "#38bdf8" : "#2563eb"} stopOpacity="0.8" />
            <stop offset="100%" stopColor="#f59a23" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0,90 H260 L310,140 H690 L740,90 H1200"
          fill="none"
          stroke={`url(#trace-${variant})`}
          strokeWidth="1.5"
          strokeDasharray="140 1200"
          className="animate-[circuitFlow_9s_linear_infinite]"
        />
        <path
          d="M1200,290 H880 L830,240 H410 L360,290 H0"
          fill="none"
          stroke={`url(#trace-${variant})`}
          strokeWidth="1.5"
          strokeDasharray="160 1200"
          className="animate-[circuitFlow_12s_linear_infinite_reverse]"
        />
      </svg>

      <style jsx>{`
        @keyframes circuitFlow {
          from {
            stroke-dashoffset: 1340;
          }
          to {
            stroke-dashoffset: -1340;
          }
        }
        @keyframes driftSlow {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          50% {
            transform: translate(24px, -18px) scale(1.06);
          }
        }
      `}</style>
    </div>
  );
}
