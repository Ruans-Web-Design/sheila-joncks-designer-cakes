import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Spark } from "./cake-site";

const seenKey = "sheila-cake-box-seen";
const reducedMotion = "(prefers-reduced-motion: reduce)";
const isHome = (path: string) => path === "/" || path === "";

export function CakeBoxReveal() {
  const [path] = useLocation();
  const [playing, setPlaying] = useState(() => {
    if (!isHome(path) || window.location.hash || window.matchMedia(reducedMotion).matches) return false;
    try {
      return window.sessionStorage.getItem(seenKey) !== "1";
    } catch {
      return false;
    }
  });
  const visible = playing && isHome(path);

  useEffect(() => {
    if (!playing) return;
    if (!visible) {
      setPlaying(false);
      return;
    }
    try {
      window.sessionStorage.setItem(seenKey, "1");
    } catch {
      // The current playback still works if storage becomes unavailable.
    }

    const finish = () => setPlaying(false);
    const preference = window.matchMedia(reducedMotion);
    const interactions = ["pointerdown", "keydown", "scroll", "wheel", "hashchange", "pagehide"] as const;
    for (const event of interactions) window.addEventListener(event, finish, { capture: true, passive: true });
    preference.addEventListener("change", finish);
    const fallback = window.setTimeout(finish, 1500);
    return () => {
      window.clearTimeout(fallback);
      preference.removeEventListener("change", finish);
      for (const event of interactions) window.removeEventListener(event, finish, true);
    };
  }, [playing, visible]);

  if (!visible) return null;
  return (
    <div
      className="cake-box-reveal"
      aria-hidden="true"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setPlaying(false);
      }}
    >
      <div className="cake-box-stage">
        <div className="cake-box-flap cake-box-top" />
        <div className="cake-box-flap cake-box-bottom" />
        <div className="cake-box-flap cake-box-left" />
        <div className="cake-box-flap cake-box-right" />
      </div>
      <div className="cake-box-seal">
        <Spark />
        <span>Sheila Jonck’s</span>
        <small>Designer Cakes</small>
      </div>
    </div>
  );
}