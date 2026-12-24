"use client";

import { useEffect, useRef } from "react";
import HeroAvatar from "./HeroAvatar";

// Depth chips sit at different translateZ so the tilt reads as real parallax
// instead of a flat card wiggle. No 3D library: one transform on one element.
const CHIPS = [
  { label: "Web", place: "-left-6 top-2 md:-left-10", z: 70, delay: "0s" },
  { label: "Mobile", place: "-right-8 top-14 md:-right-12", z: 90, delay: "0.7s" },
  { label: "Desktop", place: "-left-8 bottom-12 md:-left-14", z: 55, delay: "1.4s" },
  { label: "AI", place: "-right-2 -bottom-2 md:right-0", z: 80, delay: "2.1s" },
];

export default function HeroStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const inner = innerRef.current;
    if (!stage || !inner) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let rx = 0;
    let ry = 0;

    const apply = () => {
      raf = 0;
      inner.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const px = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const py = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      ry = Math.max(-1, Math.min(1, px)) * 10;
      rx = -Math.max(-1, Math.min(1, py)) * 10;
      if (!raf) raf = requestAnimationFrame(apply);
    };

    const reset = () => {
      rx = 0;
      ry = 0;
      if (!raf) raf = requestAnimationFrame(apply);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", reset);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", reset);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="relative shrink-0 [perspective:1200px]"
    >
      <div
        ref={innerRef}
        className="relative transition-transform duration-200 ease-out [transform-style:preserve-3d] will-change-transform"
      >
        {/*
          Slow rotating conic ring behind the avatar gives the stage depth
          without any canvas. Blurred so it reads as light, not a border.
        */}
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-10 animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,transparent_0%,rgba(168,216,255,0.28)_35%,transparent_60%,rgba(168,216,255,0.14)_85%,transparent_100%)] blur-2xl"
        />

        <div className="relative [transform:translateZ(0px)]">
          <HeroAvatar />
        </div>

        {CHIPS.map(({ label, place, z, delay }) => (
          <span
            key={label}
            aria-hidden
            className={`pointer-events-none absolute ${place}`}
            style={{ transform: `translateZ(${z}px)` }}
          >
            <span
              className="block animate-float rounded-full border border-line bg-surface/90 px-3 py-1 text-[12px] font-medium text-ink shadow-avatar"
              style={{ animationDelay: delay }}
            >
              {label}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
