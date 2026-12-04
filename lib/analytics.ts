"use client";

import posthog from "posthog-js";

/**
 * Safely captures a PostHog analytics event on the client.
 * Never send PII (such as raw email addresses) in properties.
 */
export function trackEvent(
  event: string,
  properties?: Record<string, unknown>,
) {
  if (typeof window === "undefined") return;
  if (!posthog.__loaded) return;
  posthog.capture(event, properties);
}
