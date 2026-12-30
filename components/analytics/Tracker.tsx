"use client";

import { Suspense, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

function optedOut() {
  return (
    navigator.doNotTrack === "1" ||
    (navigator as Navigator & { globalPrivacyControl?: boolean })
      .globalPrivacyControl === true
  );
}

export function sendEvent(
  type: "pageview" | "error",
  path: string,
  message?: string,
  source?: "browser" | "not-found",
) {
  if (optedOut() || /^\/(admin|api)(\/|$)/.test(path)) return;
  try {
    let session = sessionStorage.getItem("flash_session");
    if (!session) {
      session = crypto.randomUUID();
      sessionStorage.setItem("flash_session", session);
    }
    const device = /iPad|Tablet/i.test(navigator.userAgent)
      ? "Tablet"
      : /Mobi|Android/i.test(navigator.userAgent)
        ? "Mobile"
        : "Desktop";
    let referrer = "Direct";
    try {
      referrer = new URL(document.referrer).origin;
    } catch {
      /* Direct visit. */
    }
    void fetch("/api/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type,
        path,
        session,
        device,
        referrer,
        message,
        source,
      }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    /* Storage or telemetry may be disabled by the visitor. */
  }
}

function TrackerInner() {
  const pathname = usePathname();
  const lastPath = useRef("");
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    sendEvent("pageview", pathname);
  }, [pathname]);
  useEffect(() => {
    let errors = 0;
    const report = (message: string) => {
      if (errors++ < 5)
        sendEvent(
          "error",
          window.location.pathname,
          message.slice(0, 500),
          "browser",
        );
    };
    const onError = (event: ErrorEvent) =>
      report(event.message || "Unhandled browser error");
    const onRejection = (event: PromiseRejectionEvent) =>
      report(
        event.reason instanceof Error
          ? event.reason.message
          : "Unhandled promise rejection",
      );
    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);
    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, []);
  return null;
}

export function Tracker() {
  return (
    <Suspense>
      <TrackerInner />
    </Suspense>
  );
}

export function NotFoundTracker() {
  const sent = useRef(false);
  useEffect(() => {
    if (!sent.current) {
      sent.current = true;
      sendEvent(
        "error",
        window.location.pathname,
        "Page not found",
        "not-found",
      );
    }
  }, []);
  return null;
}
