import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";

const key = "sheila-cakes-analytics-v1";
const settingsEvent = "sheila:analytics-settings";
let analyticsStarted = false;
type Choice = "accepted" | "rejected";

function readChoice(): Choice | null {
  try {
    const stored = window.localStorage.getItem(key);
    return stored === "accepted" || stored === "rejected" ? stored : null;
  } catch {
    return null;
  }
}

function startAnalytics() {
  const config = document.querySelector<HTMLScriptElement>('script[data-site-analytics="runable"]');
  if (!config || analyticsStarted) return;
  analyticsStarted = true;
  const script = document.createElement("script");
  script.src = `${import.meta.env.BASE_URL}runable.js`;
  script.dataset.url = config.dataset.url;
  const hostname = config.dataset.hostname;
  script.dataset.hostname = hostname && hostname !== "localhost" ? hostname : location.hostname;
  if (import.meta.env.DEV && config.dataset.debug) script.dataset.debug = config.dataset.debug;
  document.head.append(script);
}

export function openAnalyticsSettings() {
  window.dispatchEvent(new Event(settingsEvent));
}

export function AnalyticsConsent() {
  const [choice, setChoice] = useState(readChoice);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const trigger = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (choice === "accepted") startAnalytics();
  }, [choice]);

  useEffect(() => {
    const open = () => {
      trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setSettingsOpen(true);
    };
    const sync = (event: StorageEvent) => {
      if (event.key !== key && event.key !== null) return;
      const next = readChoice();
      if (next !== "accepted" && analyticsStarted) location.reload();
      else setChoice(next);
    };
    window.addEventListener(settingsEvent, open);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(settingsEvent, open);
      window.removeEventListener("storage", sync);
    };
  }, []);

  useEffect(() => {
    if (settingsOpen) heading.current?.focus();
  }, [settingsOpen]);

  function closeSettings() {
    setSettingsOpen(false);
    trigger.current?.focus();
  }

  function choose(next: Choice) {
    try {
      window.localStorage.setItem(key, next);
    } catch {
      // A fresh browser session will default to no tracking if storage is blocked.
    }
    if (next === "rejected" && analyticsStarted) {
      // The tracker installs route listeners; reload the page without loading it.
      location.reload();
      return;
    }
    setChoice(next);
    closeSettings();
  }

  if (choice && !settingsOpen) return null;
  return (
    <aside className="analytics-banner" aria-labelledby="analytics-title" onKeyDown={(event) => {
      if (event.key === "Escape" && settingsOpen && choice) closeSettings();
    }}>
      <h2 id="analytics-title" ref={heading} tabIndex={-1}>Optional website analytics</h2>
      <p>
        With your permission, we measure which pages people visit to improve this site.
        You can browse and enquire either way. <Link href="/privacy">Privacy Policy</Link>
      </p>
      {settingsOpen && choice && <p>Analytics are currently {choice === "accepted" ? "on" : "off"}.</p>}
      <div className="analytics-actions">
        <button className="button button-outline" type="button" onClick={() => choose("rejected")}>
          Reject analytics
        </button>
        <button className="button button-outline" type="button" onClick={() => choose("accepted")}>
          Accept analytics
        </button>
      </div>
    </aside>
  );
}
