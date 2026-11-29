"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// One tiny observer drives every scroll animation on the site:
// .reveal → fades/slides in, [data-count] → counts up, header gets a shadow on scroll.
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    (window as unknown as { __motion: boolean }).__motion = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const countUp = (el: HTMLElement) => {
      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix ?? "";
      if (reduce || !target) { el.textContent = `${target}${suffix}`; return; }
      const start = performance.now();
      const dur = 1400;
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add("in");
          el.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));

    const hdr = document.querySelector(".hdr");
    const onScroll = () => hdr?.classList.toggle("scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // close the mobile menu after navigating
    document.querySelector("details.mnav")?.removeAttribute("open");

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  return null;
}
