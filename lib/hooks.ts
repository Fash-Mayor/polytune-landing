"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/* ---------- reduced motion ---------- */

const RM_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia(RM_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(RM_QUERY).matches,
    () => false,
  );
}

/* ---------- in view ---------- */

export function useInView<T extends Element>(
  options: { once?: boolean; rootMargin?: string; threshold?: number } = {},
) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  const { once = false, rootMargin = "0px", threshold = 0 } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin, threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, rootMargin, threshold]);

  return [ref, inView] as const;
}

/* ---------- scroll progress of an element ---------- */

/**
 * Calls `onProgress` with 0→1 as the element travels through the viewport.
 * mode "sticky": 0 when the top hits the top of the viewport, 1 when the
 * bottom hits the bottom (use with tall sections + sticky children).
 * mode "pass": 0 when the top enters the bottom of the viewport, 1 when the
 * bottom leaves the top.
 */
export function useScrollProgress<T extends HTMLElement>(
  onProgress: (p: number) => void,
  mode: "sticky" | "pass" = "sticky",
) {
  const ref = useRef<T>(null);
  const cbRef = useRef(onProgress);

  useEffect(() => {
    cbRef.current = onProgress;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let p: number;
      if (mode === "sticky") {
        const travel = rect.height - vh;
        p = travel <= 0 ? (rect.top <= 0 ? 1 : 0) : -rect.top / travel;
      } else {
        p = (vh - rect.top) / (vh + rect.height);
      }
      cbRef.current(Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [mode]);

  return ref;
}

/* ---------- speech (uses the browser's built-in voices) ---------- */

export function speak(text: string, lang: string, rate = 1) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return false;
  }
  const synth = window.speechSynthesis;
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = lang;
  utter.rate = rate;
  const base = lang.slice(0, 2).toLowerCase();
  const voice =
    synth.getVoices().find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ??
    synth.getVoices().find((v) => v.lang.toLowerCase().startsWith(base));
  if (voice) utter.voice = voice;
  synth.cancel();
  synth.speak(utter);
  return true;
}
