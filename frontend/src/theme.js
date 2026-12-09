import { useState, useEffect } from "react";

/* ------------------------------------------------------------------ *
 * Theme tokens
 *
 * Every color in the UI resolves through one of these semantic keys, so
 * retuning a theme means editing this object only.
 *
 * Palette: baby blue and grape purple on near-black violet (dark) or
 * lavender-white (light). Baby blue marks what is selected and what went
 * up; grape marks the main action. Losses are rose, which stays distinct
 * from baby blue for every kind of colour vision.
 * ------------------------------------------------------------------ */
const GLASS_SHADOW = "shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]";

export const THEMES = {
  light: {
    pageText: "text-[#1d1535]",
    pageBg: "bg-[#f6f4fd]",
    canvasBg: "#f6f4fd",
    scheme: "light",
    // Soft colour behind the page, drawn by Backdrop.
    glow: { grape: "rgba(130,80,223,0.16)", sky: "rgba(137,207,240,0.32)" },
    card: "border-[#e3def5] bg-white shadow-[0_1px_2px_rgba(60,30,120,0.05),0_14px_32px_-20px_rgba(60,30,120,0.28)]",
    cardDashed: "border-[#d3ccec] bg-white",
    rule: "border-[#ece8f8]",
    ruleStrong: "border-[#1d1535]",
    rowHover: "hover:bg-[#f6f4fd]",
    accentText: "text-[#5a31b0]",
    plaque: "border-[#e3def5] bg-white/80 backdrop-blur-xl shadow-[0_10px_30px_-18px_rgba(60,30,120,0.3)]",
    plaqueMuted: "text-[#6a6288]",
    input:
      "border-[#ddd7f1] bg-white text-[#1d1535] focus:border-[#6b3fc4] focus:ring-[#6b3fc4]/20",
    priceInput:
      "border-transparent bg-[#f6f4fd] text-[#0b8f3a] hover:border-[#ddd7f1] focus:border-[#6b3fc4] focus:bg-white focus:ring-[#6b3fc4]/20",
    logo: "bg-gradient-to-br from-[#89cff0] to-[#6b3fc4] text-white",
    heading: "text-[#1d1535]",
    body: "text-[#3a3254]",
    muted: "text-[#6a6288]",
    faint: "text-[#7a7398]",
    primaryBtn: "bg-[#6b3fc4] text-white hover:bg-[#7b52d1]",
    ghostBtn: "border-[#ddd7f1] text-[#3a3254] hover:bg-[#f0ecfb] hover:text-[#1d1535]",
    toggleShell: "border-[#ddd7f1] bg-[#f6f4fd]",
    toggleActive: "bg-[#6b3fc4] text-white",
    toggleIdle: "text-[#6a6288] hover:text-[#1d1535]",
    toggleLocked: "text-[#b9b3d0]",
    barTrack: "bg-[#ece8f8]",
    barFill: "bg-[#6b3fc4]",
    bullet: "bg-[#89cff0]",
    // Every figure is green; a loss stays rose so it never reads as a gain.
    num: "text-[#0b8f3a]",
    up: "text-[#0b8f3a]",
    down: "text-[#c93a5d]",
    deleteIdle: "text-[#b9b3d0] hover:text-[#c93a5d]",
    demoBadge: "border-[#6b3fc4]/25 bg-[#6b3fc4]/[0.07] text-[#54309f]",
    riskCard: "border-[#6b3fc4]/20 bg-[#6b3fc4]/[0.05]",
    riskHead: "text-[#54309f]",
    riskText: "text-[#2d2350]",
    riskDot: "bg-[#6b3fc4]",
    errorBox: "border-[#c93a5d]/25 bg-[#c93a5d]/[0.06] text-[#a02a48]",
    note: "border-[#e3def5] bg-[#efecfa] text-[#6a6288]",
    placeholder: "#a29bbd",
    chart: {
      stroke: "#ffffff",
      tooltipBg: "#ffffff",
      tooltipBorder: "#e3def5",
      tooltipText: "#3a3254",
      cash: "#d9d4ee",
      other: "#e7e3f5",
      num: "#0b8f3a",
      palette: ["#6b3fc4", "#7cc4ee", "#9a77e0", "#4a9bd6", "#bda6ee", "#2f78b3", "#52308f", "#a9dbf6"],
    },
  },
  dark: {
    pageText: "text-[#d9d5ea]",
    pageBg: "bg-[#0a0813]",
    canvasBg: "#0a0813",
    scheme: "dark",
    glow: { grape: "rgba(130,80,223,0.26)", sky: "rgba(137,207,240,0.13)" },
    card: `border-white/[0.08] bg-[#120f1d] ${GLASS_SHADOW}`,
    cardDashed: "border-white/15 bg-[#120f1d]",
    rule: "border-white/[0.07]",
    ruleStrong: "border-white/40",
    rowHover: "hover:bg-white/[0.03]",
    accentText: "text-[#9fd8f7]",
    plaque: `border-white/10 bg-[#120f1d]/75 backdrop-blur-xl ${GLASS_SHADOW}`,
    plaqueMuted: "text-[#9b95b5]",
    input:
      "border-white/10 bg-[#0c0a15] text-[#f4f2fb] focus:border-[#9fd8f7] focus:ring-[#9fd8f7]/20",
    priceInput:
      "border-transparent bg-white/[0.04] text-[#39ff6a] hover:border-white/15 focus:border-[#9fd8f7] focus:bg-[#0c0a15] focus:ring-[#9fd8f7]/20",
    logo: "bg-gradient-to-br from-[#9fd8f7] to-[#8250df] text-[#0a0813]",
    heading: "text-[#f4f2fb]",
    body: "text-[#d9d5ea]",
    muted: "text-[#9b95b5]",
    faint: "text-[#8a84a6]",
    primaryBtn: "bg-[#7f4fd6] text-white hover:bg-[#9266e0]",
    ghostBtn: "border-white/10 text-[#d9d5ea] hover:bg-white/[0.06] hover:text-white",
    toggleShell: "border-white/10 bg-white/[0.03]",
    toggleActive: "bg-[#9fd8f7] text-[#0a0813]",
    toggleIdle: "text-[#9b95b5] hover:text-white",
    toggleLocked: "text-[#5e5879]",
    barTrack: "bg-white/[0.07]",
    barFill: "bg-[#9fd8f7]",
    bullet: "bg-[#9fd8f7]",
    // Every figure is neon green; a loss is neon rose so it never reads as a gain.
    num: "text-[#39ff6a] [text-shadow:0_0_8px_rgba(57,255,106,0.55),0_0_22px_rgba(57,255,106,0.25)]",
    up: "text-[#39ff6a] [text-shadow:0_0_8px_rgba(57,255,106,0.55),0_0_22px_rgba(57,255,106,0.25)]",
    down: "text-[#ff5c85] [text-shadow:0_0_8px_rgba(255,92,133,0.5),0_0_22px_rgba(255,92,133,0.22)]",
    deleteIdle: "text-[#5e5879] hover:text-[#ff8fa8]",
    demoBadge: "border-[#8250df]/40 bg-[#8250df]/10 text-[#d3c0f7]",
    riskCard: "border-[#8250df]/30 bg-[#8250df]/[0.08]",
    riskHead: "text-[#d3c0f7]",
    riskText: "text-[#e6dcfa]",
    riskDot: "bg-[#a883ec]",
    errorBox: "border-[#ff8fa8]/30 bg-[#ff8fa8]/10 text-[#ffb3c3]",
    note: "border-white/[0.07] bg-white/[0.03] text-[#9b95b5]",
    placeholder: "#6c6687",
    chart: {
      stroke: "#120f1d",
      tooltipBg: "#1a1629",
      tooltipBorder: "#352e52",
      tooltipText: "#f4f2fb",
      cash: "#3a3454",
      other: "#2c2742",
      num: "#39ff6a",
      palette: ["#9fd8f7", "#8250df", "#6fb6e8", "#b99af0", "#4f8fd0", "#d3c0f7", "#5b3fb0", "#c7e8fb"],
    },
  },
};

/* ------------------------------------------------------------------ *
 * Adaptive theme: light during the day, dark at night, user can override
 * ------------------------------------------------------------------ */
const DAY_START_HOUR = 7; // 07:00 — switch to light
const DAY_END_HOUR = 19; // 19:00 — switch to dark

const resolveByClock = (date = new Date()) => {
  const hour = date.getHours();
  return hour >= DAY_START_HOUR && hour < DAY_END_HOUR ? "light" : "dark";
};

export function useAdaptiveTheme() {
  // Dark is the default; "auto" follows the clock and "light" is an explicit choice.
  const [mode, setMode] = useState("dark");
  const [clockTheme, setClockTheme] = useState(() => resolveByClock());

  useEffect(() => {
    if (mode !== "auto") return undefined;
    // Re-check on the minute so the theme flips live at dawn/dusk without
    // needing a reload.
    setClockTheme(resolveByClock());
    const id = setInterval(() => setClockTheme(resolveByClock()), 60_000);
    return () => clearInterval(id);
  }, [mode]);

  const resolved = mode === "auto" ? clockTheme : mode;
  return { mode, setMode, resolved, t: THEMES[resolved] };
}
