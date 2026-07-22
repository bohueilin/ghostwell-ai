"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { EvidenceLens } from "@/components/evidence/EvidenceLens";
import { HumanAuthorization } from "@/components/investigation/HumanAuthorization";
import { PolicyLedger } from "@/components/investigation/PolicyLedger";
import { TraceLedger } from "@/components/investigation/TraceLedger";
import { CASES } from "@/components/investigation/presentation-models";
import { ModeBadge } from "@/components/shared/ModeBadge";
import { PRODUCT_COPY } from "@/src/content/product-copy";
import {
  PRESENTATION_CHAPTERS,
  TOTAL_PRESENTATION_MS,
  getActivePresentationElapsed,
  getChapterStart,
  getPresentationState,
} from "@/components/presentation/timeline";

const CHAPTER_COPY = [
  {
    kicker: "01 / PROBLEM + PROMISE",
    statement:
      "Historical infrastructure can survive on paper after the database loses the record.",
    detail:
      "GhostWell reconciles cross-era evidence so specialists can prioritize safe field verification without treating a model hypothesis as fact.",
  },
  {
    kicker: "02 / HISTORICAL SOURCE",
    statement: "A bounded map observation starts the case—not the conclusion.",
    detail:
      "The Map Archaeologist sees only the historical source. A circular survey notation is visible, but its asset type and present condition remain unresolved.",
  },
  {
    kicker: "03 / AERIAL SOURCE",
    statement:
      "A second specialist inspects the present surface independently.",
    detail:
      "A surface disturbance is visible near an access track. RGB imagery cannot establish material, hazard, or subsurface cause.",
  },
  {
    kicker: "04 / DETERMINISTIC TOOL",
    statement:
      "Code checks the registry relationship; the model does not calculate it.",
    detail:
      "The configured review-radius result is reproducible. Missing registry coverage remains a limitation, never proof of physical absence.",
  },
  {
    kicker: "05 / ADVERSARIAL REVIEW",
    statement:
      "The Skeptic must make the strongest case that the evidence is wrong.",
    detail:
      "The alternative, missing evidence, and disconfirming test remain visible instead of being averaged into a confidence score.",
  },
  {
    kicker: "06 / MACHINE DISPOSITION",
    statement: "Six typed rules expose why the case can—or cannot—advance.",
    detail:
      "Policy decides only the bounded machine disposition. It does not grant permission, approve access, or dispatch a team.",
  },
  {
    kicker: "07 / RECORDED DEMO BOUNDARY",
    statement: "Recommendation and human authorization are separate events.",
    detail:
      "This public tour stops at the authorization boundary. No reviewer identity or approval event is asserted here.",
  },
  {
    kicker: "08 / TRACE + PLATFORM",
    statement:
      "The trace proves what happened—and where the public proof stops.",
    detail:
      "The same propose, verify, challenge, gate, authorize, and trace pattern can govern other fragmented infrastructure investigations.",
  },
] as const;

type PlaybackSession = {
  readonly elapsedAtStartMs: number;
  readonly startedAtMs: number;
};

const presentationCase = (() => {
  const found = CASES.find(({ id }) => id === "gw-strong-candidate");
  if (!found) throw new Error("The recorded presentation case is unavailable.");
  return found;
})();

function formatElapsed(elapsedMs: number): string {
  const totalSeconds = Math.floor(elapsedMs / 1_000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function isInteractiveTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return Boolean(
    target.isContentEditable ||
    target.closest("button, a, input, textarea, select, [contenteditable]"),
  );
}

export function PresentationController() {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [showDetails, setShowDetails] = useState(true);
  const [fullscreenHint, setFullscreenHint] = useState(false);
  const elapsedRef = useRef(0);
  const playbackRef = useRef<PlaybackSession | null>(null);
  const timelineState = getPresentationState(elapsedMs);
  const chapterIndex = timelineState.chapterIndex;
  const chapter = PRESENTATION_CHAPTERS[chapterIndex];
  const copy = CHAPTER_COPY[chapterIndex];

  const commitElapsed = useCallback((candidateMs: number) => {
    const state = getPresentationState(candidateMs);
    const nextElapsed = state.complete
      ? TOTAL_PRESENTATION_MS
      : getChapterStart(state.chapterIndex) + state.chapterElapsedMs;
    elapsedRef.current = nextElapsed;
    setElapsedMs(nextElapsed);
    return nextElapsed;
  }, []);

  const currentElapsed = useCallback(() => {
    const session = playbackRef.current;
    return session
      ? getActivePresentationElapsed(
          session.elapsedAtStartMs,
          session.startedAtMs,
          performance.now(),
        )
      : elapsedRef.current;
  }, []);

  const pausePlayback = useCallback(() => {
    if (playbackRef.current) commitElapsed(currentElapsed());
    playbackRef.current = null;
    setIsPlaying(false);
  }, [commitElapsed, currentElapsed]);

  const startPlayback = useCallback(() => {
    const startElapsed =
      elapsedRef.current >= TOTAL_PRESENTATION_MS
        ? commitElapsed(0)
        : elapsedRef.current;
    playbackRef.current = {
      elapsedAtStartMs: startElapsed,
      startedAtMs: performance.now(),
    };
    setIsPlaying(true);
  }, [commitElapsed]);

  const togglePlayback = useCallback(() => {
    if (playbackRef.current) pausePlayback();
    else startPlayback();
  }, [pausePlayback, startPlayback]);

  const openChapter = useCallback(
    (index: number) => {
      pausePlayback();
      commitElapsed(getChapterStart(index));
    },
    [commitElapsed, pausePlayback],
  );

  const back = useCallback(() => {
    const active = getPresentationState(currentElapsed()).chapterIndex;
    openChapter(active - 1);
  }, [currentElapsed, openChapter]);

  const next = useCallback(() => {
    const state = getPresentationState(currentElapsed());
    if (state.complete) return;

    if (state.chapterIndex === PRESENTATION_CHAPTERS.length - 1) {
      pausePlayback();
      commitElapsed(TOTAL_PRESENTATION_MS);
      return;
    }

    openChapter(state.chapterIndex + 1);
  }, [commitElapsed, currentElapsed, openChapter, pausePlayback]);

  const restart = useCallback(() => {
    openChapter(0);
    setShowDetails(true);
    setFullscreenHint(false);
  }, [openChapter]);

  useEffect(() => {
    const shouldAutoplay = !window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const frame = window.requestAnimationFrame(() => {
      setIsReady(true);
      if (shouldAutoplay) startPlayback();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [startPlayback]);

  useEffect(() => {
    if (!isPlaying) return;

    const tick = () => {
      const session = playbackRef.current;
      if (!session) return;
      const nextElapsed = commitElapsed(
        getActivePresentationElapsed(
          session.elapsedAtStartMs,
          session.startedAtMs,
          performance.now(),
        ),
      );
      if (nextElapsed >= TOTAL_PRESENTATION_MS) {
        playbackRef.current = null;
        setIsPlaying(false);
      }
    };

    const timer = window.setInterval(tick, 100);
    return () => window.clearInterval(timer);
  }, [commitElapsed, isPlaying]);

  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.hidden) pausePlayback();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", onVisibilityChange);
  }, [pausePlayback]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (isInteractiveTarget(event.target)) return;

      if (event.code === "Space") {
        event.preventDefault();
        togglePlayback();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        back();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        next();
        return;
      }

      switch (event.key.toLowerCase()) {
        case "r":
          restart();
          break;
        case "n":
          next();
          break;
        case "f":
          setFullscreenHint((current) => !current);
          break;
        case "d":
          setShowDetails((current) => !current);
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [back, next, restart, togglePlayback]);

  return (
    <main className="presentation-shell" data-ready={isReady} id="main-content">
      <header className="presentation-topline">
        <div className="presentation-brand">
          <Image
            className="presentation-registration"
            src="/visuals/ghostwell-registration-mark-light.svg"
            width={40}
            height={40}
            alt=""
          />
          <b>GHOSTWELL AI</b>
        </div>
        <ModeBadge mode="recorded" detailed={showDetails} />
        <span className="presentation-case-label">
          {PRODUCT_COPY.publicCaseLabel}
        </span>
      </header>

      <section className="presentation-stage" aria-live="polite">
        <div className="presentation-copy">
          <p>{copy.kicker}</p>
          <h1>{chapter.title}</h1>
          <blockquote>{copy.statement}</blockquote>
          {showDetails && <small>{copy.detail}</small>}
        </div>

        <div className="presentation-visual" data-stage-index={chapterIndex}>
          {chapterIndex === 0 && (
            <figure className="presentation-cinematic">
              <picture>
                <source
                  type="image/avif"
                  srcSet="/visuals/ghostwell-cinematic-hero-wide-v1.avif"
                />
                <source
                  type="image/webp"
                  srcSet="/visuals/ghostwell-cinematic-hero-wide-v1.webp"
                />
                <img
                  src="/visuals/ghostwell-cinematic-hero-fallback-v1.png"
                  alt="Conceptual map-to-aerial illustration with a highlighted evidence-review ring; not site evidence."
                  width={1672}
                  height={941}
                  decoding="async"
                />
              </picture>
              <figcaption>
                CONCEPTUAL ILLUSTRATION · NOT SITE EVIDENCE
              </figcaption>
            </figure>
          )}
          {chapterIndex === 1 && (
            <EvidenceLens
              variant="presentation"
              stage="sources"
              focus="historical"
              showLabels={showDetails}
              historicalAsset={presentationCase.historicalAsset}
              currentAsset={presentationCase.currentAsset}
            />
          )}
          {chapterIndex === 2 && (
            <EvidenceLens
              variant="presentation"
              stage="sources"
              focus="current"
              showLabels={showDetails}
              historicalAsset={presentationCase.historicalAsset}
              currentAsset={presentationCase.currentAsset}
            />
          )}
          {chapterIndex === 3 && (
            <section
              className="presentation-registry"
              aria-label="Deterministic registry finding"
            >
              <p>DETERMINISTIC REGISTRY RESOLVER</p>
              <div className="presentation-registry__vector" aria-hidden="true">
                <span>CANDIDATE</span>
                <i />
                <span>PUBLIC RECORDS</span>
              </div>
              <strong>NO_DOCUMENTED_MATCH_WITHIN_100M</strong>
              <small>
                Calculated in TypeScript against the recorded public-data
                snapshot. Registry absence does not prove physical absence.
              </small>
            </section>
          )}
          {chapterIndex === 4 && (
            <section
              className="presentation-skeptic"
              aria-labelledby="presentation-skeptic-title"
            >
              <p>SKEPTIC · REQUIRED CHALLENGE</p>
              <h2 id="presentation-skeptic-title">Strongest alternative</h2>
              <blockquote>
                The modern disturbance may be an ordinary access or agricultural
                feature unrelated to the historical notation.
              </blockquote>
              <dl>
                <div>
                  <dt>Missing evidence</dt>
                  <dd>No field observation or sensor data.</dd>
                </div>
                <div>
                  <dt>Disconfirming test</dt>
                  <dd>
                    Compare independent higher-resolution imagery, then use
                    authorized field inspection only if policy permits.
                  </dd>
                </div>
              </dl>
            </section>
          )}
          {chapterIndex === 5 && <PolicyLedger stage="gate" />}
          {chapterIndex === 6 && (
            <div className="presentation-authorization">
              <HumanAuthorization gateReached approved={false} />
              <p className="presentation-boundary-note">
                NO APPROVAL RECORDED IN THIS TOUR
              </p>
            </div>
          )}
          {chapterIndex === 7 && (
            <div className="presentation-outcome">
              <TraceLedger stage="dossier" publicPreview />
              <aside>
                <p>BOUNDED OUTCOME</p>
                <strong>FIELD_VERIFICATION_RECOMMENDED</strong>
                <span>Recommendation is not authorization.</span>
              </aside>
            </div>
          )}
        </div>
      </section>

      <footer className="presentation-controls">
        <div className="presentation-timeline">
          <div className="presentation-timeline__status">
            <span>
              CHAPTER {chapterIndex + 1} / {PRESENTATION_CHAPTERS.length}
            </span>
            <b data-testid="presentation-time">
              {formatElapsed(elapsedMs)} /{" "}
              {formatElapsed(TOTAL_PRESENTATION_MS)}
            </b>
          </div>
          <progress
            aria-label="90-second tour progress"
            max={TOTAL_PRESENTATION_MS}
            value={elapsedMs}
          />
        </div>

        <nav className="presentation-progress" aria-label="Tour chapters">
          {PRESENTATION_CHAPTERS.map((item, index) => (
            <button
              type="button"
              className={
                index === chapterIndex
                  ? "is-active"
                  : index < chapterIndex
                    ? "is-complete"
                    : ""
              }
              onClick={() => openChapter(index)}
              disabled={!isReady}
              aria-current={index === chapterIndex ? "step" : undefined}
              aria-label={`Open chapter ${index + 1}: ${item.title}`}
              key={item.title}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <b>{item.title}</b>
            </button>
          ))}
        </nav>

        <div className="presentation-transport" aria-label="Tour controls">
          <button
            type="button"
            onClick={back}
            aria-label="Back one chapter"
            disabled={!isReady}
          >
            Back
          </button>
          <button
            className="presentation-transport__primary"
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? "Pause tour" : "Play tour"}
            disabled={!isReady}
          >
            {isPlaying ? "Pause" : "Play"}
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next chapter"
            disabled={!isReady || timelineState.complete}
          >
            Next
          </button>
          <button
            type="button"
            onClick={restart}
            aria-label="Restart tour"
            disabled={!isReady}
          >
            Restart
          </button>
        </div>

        {timelineState.complete ? (
          <div
            className="presentation-closing-actions"
            aria-label="Tour complete"
          >
            <p>
              <b>TOUR COMPLETE</b>
              <span>Authorization remains pending.</span>
            </p>
            <Link href="/case/gw-strong-candidate">View a worked case</Link>
            <Link href="/investigate">Start a governed investigation</Link>
          </div>
        ) : !isPlaying ? (
          <div className="keyboard-legend" aria-label="Keyboard controls">
            <span>
              <kbd>Space</kbd> Play / pause
            </span>
            <span>
              <kbd>←</kbd> <kbd>→</kbd> / <kbd>N</kbd> Back / next
            </span>
            <span>
              <kbd>R</kbd> Restart
            </span>
            <button
              type="button"
              onClick={() => setFullscreenHint((current) => !current)}
              disabled={!isReady}
            >
              <kbd>F</kbd> Fullscreen hint
            </button>
            <button
              type="button"
              onClick={() => setShowDetails((current) => !current)}
              disabled={!isReady}
            >
              <kbd>D</kbd> {showDetails ? "Hide detail" : "Show detail"}
            </button>
          </div>
        ) : null}
      </footer>

      {fullscreenHint && (
        <div className="fullscreen-hint" role="status">
          Use the browser&apos;s fullscreen command for a clean 1280 × 720
          capture.
        </div>
      )}
    </main>
  );
}
