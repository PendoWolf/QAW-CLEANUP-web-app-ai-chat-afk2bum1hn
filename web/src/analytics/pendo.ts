// Pendo Track Events. The Pendo agent attaches the visitor, account, timestamp and URL
// to every event, so the properties only carry the event's own context.
export type TrackEventProperties = Record<string, string | number | boolean | string[] | undefined>;

interface PendoAgent {
  track: (event: string, properties?: TrackEventProperties) => void;
}

declare global {
  interface Window {
    pendo?: PendoAgent;
  }
}

/** Sends a Pendo Track Event. Does nothing when the Pendo agent isn't loaded, and never throws. */
export function trackEvent(name: string, properties: TrackEventProperties): void {
  try {
    window.pendo?.track(name, properties);
  } catch {
    // Tracking must never break the app.
  }
}
