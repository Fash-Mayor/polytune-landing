"use client";

import { useSyncExternalStore } from "react";
import { trackEvent } from "./analytics";

export type WaitlistState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string }
  | {
      status: "success";
      email: string;
      language: string | null;
      position: number | null;
      already: boolean;
    };

const STORAGE_KEY = "polytune:waitlist";
const IDLE: WaitlistState = { status: "idle" };

let state: WaitlistState = IDLE;
let hydrated = false;
const listeners = new Set<() => void>();

function emit(next: WaitlistState) {
  state = next;
  listeners.forEach((l) => l());
}

function hydrate() {
  if (hydrated || typeof window === "undefined") return;
  hydrated = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved && typeof saved.email === "string") {
      state = {
        status: "success",
        email: saved.email,
        language: saved.language ?? null,
        position: typeof saved.position === "number" ? saved.position : null,
        already: true,
      };
    }
  } catch {
    /* ignore */
  }
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (!hydrated) {
    hydrate();
    if (state !== IDLE) queueMicrotask(cb);
  }
  return () => listeners.delete(cb);
}

export function useWaitlist() {
  const snapshot = useSyncExternalStore(
    subscribe,
    () => state,
    () => IDLE,
  );
  return { state: snapshot, join, reset };
}

export function reset() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
  emit(IDLE);
}

export async function join(input: {
  email: string;
  language?: string | null;
  source: string;
  company?: string;
}) {
  emit({ status: "loading" });
  try {
    const params = new URLSearchParams(window.location.search);
    const res = await fetch("/api/waitlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: input.email,
        language: input.language || null,
        source: input.source,
        company: input.company ?? "",
        utm: params.get("utm_source") ?? params.get("ref") ?? null,
        referrer: document.referrer || null,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      emit({
        status: "error",
        message:
          data.error ??
          "Something went wrong on our side. Give it another go in a moment.",
      });
      return;
    }
    const next: WaitlistState = {
      status: "success",
      email: input.email.trim().toLowerCase(),
      language: input.language || null,
      position: typeof data.position === "number" ? data.position : null,
      already: Boolean(data.already),
    };
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          email: next.email,
          language: next.language,
          position: next.position,
        }),
      );
    } catch {
      /* ignore */
    }
    emit(next);
    trackEvent("Waitlist_Joined", {
      source: input.source,
      language: next.language ?? "unspecified",
      already: next.already,
      position: next.position,
    });
  } catch {
    emit({
      status: "error",
      message: "We couldn't reach the server. Check your connection and try again.",
    });
  }
}

export const maskEmail = (email: string) => {
  const [user, domain] = email.split("@");
  if (!domain) return email;
  return `${user.slice(0, 1)}${"•".repeat(Math.max(2, Math.min(6, user.length - 1)))}@${domain}`;
};
