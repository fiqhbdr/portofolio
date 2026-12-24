"use client";

import { useEffect, useRef } from "react";

/**
 * Words light up as the block scrolls through the viewport. Opacity is written
 * straight to the spans on scroll (no React re-render) and the whole thing is
 * skipped under prefers-reduced-motion.
 */
export default function ScrollRevealText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const spans = Array.from(
      el.querySelectorAll<HTMLSpanElement>("[data-word]"),
    );
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      spans.forEach((span) => (span.style.opacity = "1"));
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.88;
      const end = vh * 0.25;

      // 0 when the block top is at `start`, 1 when it reaches `end`.
      const raw = (start - rect.top) / Math.max(start - end, 1);
      const progress = Math.min(Math.max(raw, 0), 1);

      // Small lead-in so the first words are already readable on entry.
      const lead = 2;
      const total = spans.length + lead;
      spans.forEach((span, i) => {
        const wordProgress = Math.min(
          Math.max(progress * total - i, 0),
          1,
        );
        span.style.opacity = String(0.16 + 0.84 * wordProgress);
      });
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((word, i) => (
          <span key={i} data-word style={{ opacity: 0.16 }}>
            {word}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </p>
  );
}
