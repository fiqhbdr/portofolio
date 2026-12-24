"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    // Library defaults (lerp 0.1): the page follows input quickly, so it reads
    // as glide rather than lag.
    const lenis = new Lenis({ autoRaf: true });

    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      if (!link) return;
      const id = link.getAttribute("href")?.slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;

      // Let Lenis own the jump so the sticky header offset and easing stay
      // consistent with the rest of the page.
      event.preventDefault();
      lenis.scrollTo(target, { offset: -96 });
      history.replaceState(null, "", `#${id}`);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, []);

  return null;
}
