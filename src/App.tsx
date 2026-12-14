import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { CONFIG } from "./config";

/* ---------- decoration (same look as the full invitation) ---------- */
const Floral = ({ className }: { className: string }) => (
  <svg className={`floral ${className}`} viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke="#C49A45" strokeWidth="1">
    <path d="M4 116C4 60 40 20 116 4M4 116C30 90 50 70 70 40M4 80c14-4 24-14 26-28M20 116c4-14 14-24 28-26" />
    <circle cx="70" cy="40" r="5" /><circle cx="30" cy="52" r="4" /><circle cx="48" cy="90" r="4" />
  </svg>
);

const Divider = () => <div className="divider" aria-hidden="true"><span>✦</span></div>;

type Kind = "motes" | "bokeh";
function Deco({ kind, n = 12, children }: { kind?: Kind; n?: number; children?: ReactNode }) {
  return (
    <div className="deco" aria-hidden="true">
      {kind && Array.from({ length: n }).map((_, i) => (
        <i key={i} className={`d-${kind}`} style={{
          left: `${(i * 37 + 11) % 96}%`,
          ...(kind === "bokeh" ? { top: `${(i * 53 + 7) % 90}%` } : {}),
          animationDelay: `${-((i * 1.9) % 14)}s`,
          animationDuration: `${9 + (i % 6) * 2}s`,
          "--s": 0.6 + (i % 5) * 0.25,
        } as CSSProperties} />
      ))}
      {children}
    </div>
  );
}

/* ---------- 01 envelope gate ---------- */
function Envelope({ onOpen }: { onOpen: () => void }) {
  const [opening, setOpening] = useState(false);
  const go = () => {
    if (opening) return;
    setOpening(true);
    onOpen(); // runs inside the click, so the browser allows audio to play
  };
  return (
    <div className={`gate ${opening ? "gate-out" : ""}`}>
      <p className="script">You are invited</p>
      <button className={`envelope ${opening ? "open" : ""}`} onClick={go} aria-label="Open invitation">
        <span className="env-back" />
        <span className="letter">
          <small>An evening to remember</small>
          <b>{CONFIG.firstName}</b>
          <small>turns eighteen</small>
        </span>
        <span className="env-front" />
        <span className="flap" />
        <span className="seal">C</span>
      </button>
      <p className="hint">Tap the envelope to open invitation</p>
    </div>
  );
}

/* ---------- 02 the invitation ---------- */
const Invite = () => (
  <header className="invite">
    <Deco kind="bokeh" n={7}><i className="rays" /><i className="sun" /></Deco>
    <Deco kind="motes" n={14} />
    <Floral className="tl" /><Floral className="tr" /><Floral className="bl" /><Floral className="br" />
    <div className="invite-copy">
      <p className="script" style={{ "--i": 0 } as CSSProperties}>You are invited</p>
      <p className="eyebrow to" style={{ "--i": 1 } as CSSProperties}>to</p>
      <h1 style={{ "--i": 2 } as CSSProperties}>{CONFIG.firstName}’s Debut</h1>
      <div style={{ "--i": 3 } as CSSProperties}><Divider /></div>
      <p className="when" style={{ "--i": 4 } as CSSProperties}>this coming</p>
      <p className="bigdate" style={{ "--i": 5 } as CSSProperties}>{CONFIG.dateLabel}</p>
      <p className="tag" style={{ "--i": 6 } as CSSProperties}>{CONFIG.motif} — a celebration of life, love &amp; new beginnings</p>
    </div>
  </header>
);

/* ---------- app ---------- */
export default function App() {
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);

  const open = () => {
    audio.current?.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    setTimeout(() => setOpened(true), 1800); // let the envelope animation finish
  };
  const toggle = () => {
    const a = audio.current; if (!a) return;
    if (a.paused) { a.play(); setPlaying(true); } else { a.pause(); setPlaying(false); }
  };

  useEffect(() => { document.body.style.overflow = opened ? "" : "hidden"; }, [opened]);

  return (
    <>
      <audio ref={audio} src={CONFIG.music} loop preload="auto" />
      {!opened && <Envelope onOpen={open} />}
      {opened && (
        <main className="reveal">
          <button className="music" onClick={toggle} aria-label={playing ? "Pause music" : "Play music"}>{playing ? "❚❚" : "♪"}</button>
          <Invite />
        </main>
      )}
    </>
  );
}