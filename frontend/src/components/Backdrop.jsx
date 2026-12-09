import React, { useEffect } from "react";

/**
 * The page behind everything: one flat colour with two soft glows, grape at
 * the top left and baby blue at the top right. Pure CSS, so it costs nothing
 * to draw and never needs a fallback.
 */
export function Backdrop({ t }) {
  useEffect(() => {
    const root = document.documentElement;
    root.style.backgroundColor = t.canvasBg;
    root.style.colorScheme = t.scheme;
  }, [t]);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-0 transition-colors duration-500 ${t.pageBg}`}
      style={{
        backgroundImage: [
          `radial-gradient(60rem 36rem at 8% -8%, ${t.glow.grape}, transparent 70%)`,
          `radial-gradient(52rem 32rem at 96% -4%, ${t.glow.sky}, transparent 70%)`,
        ].join(","),
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}

/**
 * Full-page wrapper used by every screen. Transparent, so the app-level
 * Backdrop shows through; z-index lifts content above it.
 */
export function PageShell({ t, className = "", children }) {
  return (
    <div
      className={`relative min-h-screen font-sans transition-colors duration-500 ${t.pageText} ${className}`}
      style={{ zIndex: 1 }}
    >
      {children}
    </div>
  );
}
