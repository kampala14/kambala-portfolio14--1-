"use client";

import { useEffect } from "react";

export default function ChunkErrorGuard() {
  useEffect(() => {
    const handleError = (e: ErrorEvent) => {
      if (
        e.message && 
        (e.message.includes("Loading chunk") || 
         e.message.includes("ChunkLoadError"))
      ) {
        console.warn("ChunkLoadError detected. Refreshing page to load the newest version...", e);
        window.location.reload();
      }
    };

    const handleUnhandledRejection = (e: PromiseRejectionEvent) => {
      const reasonStr = e.reason?.toString() || "";
      if (
        reasonStr.includes("ChunkLoadError") || 
        reasonStr.includes("Loading chunk") ||
        (e.reason?.name && e.reason.name === "ChunkLoadError")
      ) {
        console.warn("Unhandled ChunkLoadError detected. Refreshing page...", e);
        e.preventDefault();
        window.location.reload();
      }
    };

    window.addEventListener("error", handleError);
    window.addEventListener("unhandledrejection", handleUnhandledRejection);

    return () => {
      window.removeEventListener("error", handleError);
      window.removeEventListener("unhandledrejection", handleUnhandledRejection);
    };
  }, []);

  return null;
}
