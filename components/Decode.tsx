"use client";

import { useEffect, useRef, useState } from "react";

const SCRAMBLE = "!<>-_\\/[]{}—=+*^?#________";

// Decodes left to right: characters settle in order while the tail scrambles.
export default function Decode({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(text);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let started = false;

    const run = () => {
      const total = text.length * 3 + 12;
      let frame = 0;

      const tick = () => {
        frame += 1;
        const settled = Math.floor((frame / total) * text.length);
        let out = "";
        for (let i = 0; i < text.length; i++) {
          if (i < settled || text[i] === " ") {
            out += text[i];
          } else {
            out += SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)];
          }
        }
        setShown(out);
        if (frame < total) {
          raf = requestAnimationFrame(tick);
        } else {
          setShown(text);
        }
      };

      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        observer.disconnect();
        run();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [text]);

  return (
    <span ref={ref} className={className}>
      <span aria-hidden>{shown}</span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
