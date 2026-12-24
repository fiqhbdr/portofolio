"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Mobile-only bottom bar so "hire me" is always one thumb-tap away after the
 * hero, without covering the contact form: it fades out once #contact is on
 * screen.
 */
export default function MobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    const contact = document.getElementById("contact");
    if (!hero || !contact) return;

    let pastHero = false;
    let atContact = false;
    const sync = () => setVisible(pastHero && !atContact);

    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        pastHero = !entry.isIntersecting;
        sync();
      },
      { threshold: 0 },
    );
    const contactObserver = new IntersectionObserver(
      ([entry]) => {
        atContact = entry.isIntersecting;
        sync();
      },
      { threshold: 0.15 },
    );

    heroObserver.observe(hero);
    contactObserver.observe(contact);

    return () => {
      heroObserver.disconnect();
      contactObserver.disconnect();
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] transition-all duration-300 md:hidden ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <a
        href="#contact"
        className="flex items-center justify-between gap-3 rounded-2xl border border-accent/30 bg-surface px-5 py-3.5 text-[15px] font-semibold text-ink shadow-avatar"
      >
        Butuh jasa? Hubungi saya
        <span aria-hidden className="animate-arrow-x text-accent">
          →
        </span>
      </a>
    </div>
  );
}
