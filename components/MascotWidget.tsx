"use client";

import * as React from "react";

const messages = ["Hi there! ✨", "Need help?", "Boop! 💕", "Come say hi!"];

interface MascotWidgetProps {
  src?: string;
  alt?: string;
  initialBubble?: string;
}

export default function MascotWidget({
  src = "/images/mimo-mascot.png",
  alt = "Mimo Mascot",
  initialBubble = "Come say hi!",
}: MascotWidgetProps) {
  const mascotRef = React.useRef<HTMLDivElement>(null);
  const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const [bouncing, setBouncing] = React.useState(false);
  const [showBubble, setShowBubble] = React.useState(false);
  const [bubbleText, setBubbleText] = React.useState(initialBubble);
  const [msgIndex, setMsgIndex] = React.useState(0);
  const [tiltStyle, setTiltStyle] = React.useState<React.CSSProperties>({});

  React.useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const el = mascotRef.current;
      if (!el || bouncing) return;

      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = e.clientX - centerX;
      const deltaY = e.clientY - centerY;

      const rotate = Math.max(-12, Math.min(12, deltaX * 0.03));
      const shiftX = Math.max(-8, Math.min(8, deltaX * 0.015));
      const shiftY = Math.max(-8, Math.min(8, deltaY * 0.015));

      setTiltStyle({
        transform: `translate(${shiftX}px, ${shiftY}px) rotate(${rotate}deg)`,
      });
    };

    document.addEventListener("mousemove", onMouseMove);
    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [bouncing]);

  const handleClick = () => {
    setBouncing(false);
    requestAnimationFrame(() => {
      setBouncing(true);
    });

    setBubbleText(messages[msgIndex]);
    setMsgIndex((prev) => (prev + 1) % messages.length);
    setShowBubble(true);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setBouncing(false);
      setShowBubble(false);
    }, 1500);
  };

  return (
    <div className="flex items-center justify-center py-4">
      <div
        ref={mascotRef}
        role="button"
        tabIndex={0}
        aria-label="Mimo mascot — click to say hi"
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleClick();
          }
        }}
        style={bouncing ? undefined : tiltStyle}
        className={`group relative w-44 sm:w-52 cursor-pointer select-none transition-transform duration-200 ease-out ${
          bouncing ? "animate-[happyJump_0.6s_cubic-bezier(0.34,1.56,0.64,1)]" : "animate-[gentleFloat_3s_ease-in-out_infinite]"
        }`}
      >
        <div
          className={`pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-2xl bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-800 shadow-md transition-all duration-200 ${
            showBubble
              ? "scale-100 opacity-100"
              : "scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100"
          }`}
        >
          {bubbleText}
        </div>
        <img
          src={src}
          alt={alt}
          className="block h-auto w-full mix-blend-multiply drop-shadow-sm"
        />
      </div>

      <style jsx>{`
        @keyframes gentleFloat {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        @keyframes happyJump {
          0% {
            transform: scale(1, 1) translateY(0);
          }
          30% {
            transform: scale(1.15, 0.85) translateY(6px);
          }
          60% {
            transform: scale(0.92, 1.1) translateY(-22px);
          }
          100% {
            transform: scale(1, 1) translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
