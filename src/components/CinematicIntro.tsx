import { useCallback, useEffect, useRef, useState } from 'react';
import characterImg from '../assets/hemanth-character.png';
import { useReducedMotion } from '../hooks/useReducedMotion';

const SESSION_KEY = 'hemanth_portfolio_intro_seen_v2';
const INTRO_DURATION_MS = 3850;
const EXIT_START_MS = 3200;

interface CinematicIntroProps {
  onComplete: () => void;
}

export function shouldPlayIntro(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }
  try {
    return window.sessionStorage.getItem(SESSION_KEY) !== '1';
  } catch {
    return false;
  }
}

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const reducedMotion = useReducedMotion();
  const [exiting, setExiting] = useState(false);
  const finishedRef = useRef(false);
  const exitingRef = useRef(false);
  const skipTimerRef = useRef<number | null>(null);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore restricted storage errors
    }
    onComplete();
  }, [onComplete]);

  const handleSkip = useCallback(() => {
    if (exitingRef.current || finishedRef.current) return;
    exitingRef.current = true;
    setExiting(true);
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore restricted storage errors
    }
    skipTimerRef.current = window.setTimeout(finish, 300);
  }, [finish]);

  useEffect(() => {
    if (reducedMotion) {
      finish();
      return;
    }

    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore restricted storage errors
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Pure CSS drives beats 1–4 for silky 60fps timing:
    // 0.00–0.65s: Black screen + soft orange/amber horizon light
    // 0.35–1.35s: Oversized condensed PORTFOLIO reveals behind avatar
    // 0.95–2.15s: Existing transparent avatar rises into foreground with gentle zoom
    // 1.85–2.85s: Name + AI/ML developer title appear cleanly
    // 3.20–3.85s: Smooth cinematic dissolve into existing homepage
    const exitTimer = window.setTimeout(() => {
      if (!exitingRef.current) {
        exitingRef.current = true;
        setExiting(true);
      }
    }, EXIT_START_MS);
    const doneTimer = window.setTimeout(finish, INTRO_DURATION_MS);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleSkip();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      if (skipTimerRef.current !== null) {
        window.clearTimeout(skipTimerRef.current);
      }
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [reducedMotion, finish, handleSkip]);

  return (
    <div
      className={`intro-overlay ${exiting ? 'intro-overlay--exiting' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio opening sequence"
    >
      {/* Layer 0: Deep obsidian backdrop + electric orange/amber lighting */}
      <div className="intro-horizon-beam" aria-hidden="true" />
      <div className="intro-ambient-amber" aria-hidden="true" />
      <div className="intro-vignette" aria-hidden="true" />

      <button
        type="button"
        className="intro-skip-btn"
        onClick={handleSkip}
        aria-label="Skip opening sequence"
      >
        Skip Intro
      </button>

      {/* Main layered poster composition */}
      <div className="intro-poster">
        {/* Layer 1: Oversized condensed PORTFOLIO typography BEHIND avatar */}
        <div className="intro-wordmark-layer" aria-hidden="true">
          <div className="intro-wordmark-glow-wrap">
            <span className="intro-wordmark">PORTFOLIO</span>
          </div>
        </div>

        {/* Layer 2: Soft orange/amber rim glow behind foreground avatar */}
        <div className="intro-avatar-rim" aria-hidden="true" />

        {/* Layer 3: Existing transparent avatar centered IN FRONT */}
        <div className="intro-avatar-foreground">
          <img
            src={characterImg}
            alt="Hemanth Rajkumar A R"
            className="intro-avatar-img"
            width={540}
            height={560}
            loading="eager"
            decoding="sync"
            draggable={false}
          />
        </div>

        {/* Layer 4: Subtle lower cinematic vignette so title sits crisply */}
        <div className="intro-bottom-scrim" aria-hidden="true" />

        {/* Layer 5: Name & AI/ML Developer Title */}
        <div className="intro-credit">
          <div className="intro-credit__rule" aria-hidden="true" />
          <p className="intro-credit__name">HEMANTH RAJKUMAR A R</p>
          <p className="intro-credit__role">AI/ML Engineering Student &amp; Software Developer</p>
        </div>
      </div>
    </div>
  );
}
