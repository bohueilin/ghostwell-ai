"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { EvidenceLens } from "@/components/evidence/EvidenceLens";
import { HumanAuthorization } from "@/components/investigation/HumanAuthorization";
import { PolicyLedger } from "@/components/investigation/PolicyLedger";
import { TraceLedger } from "@/components/investigation/TraceLedger";
import type { InvestigationStage } from "@/components/investigation/presentation-models";
import { ModeBadge } from "@/components/shared/ModeBadge";

const STAGE_DURATION_MS = 11_000;

const PRESENTATION_STAGES = [
  {
    title: "The forgotten record",
    kicker: "01 / ARCHIVE",
    statement: "A mark survives on paper after the database loses the asset.",
    detail: "Historical evidence is a hypothesis source—not a site conclusion.",
    evidenceStage: "sources" as InvestigationStage,
  },
  {
    title: "The present surface",
    kicker: "02 / CURRENT",
    statement: "A second source inspects what remains visible now.",
    detail:
      "Current RGB imagery cannot establish hazard, material, or subsurface cause.",
    evidenceStage: "sources" as InvestigationStage,
  },
  {
    title: "Independent interpretation",
    kicker: "03 / SPECIALISTS",
    statement:
      "Specialists inspect separate evidence before they see one another.",
    detail:
      "Structured outputs preserve the boundary between observation and synthesis.",
    evidenceStage: "specialists" as InvestigationStage,
  },
  {
    title: "The strongest challenge",
    kicker: "04 / SKEPTIC",
    statement:
      "A useful agent searches for the best reason the evidence may be wrong.",
    detail:
      "The alternate explanation and missing evidence remain visible in the record.",
    evidenceStage: "skeptic" as InvestigationStage,
  },
  {
    title: "Permission is code",
    kicker: "05 / POLICY",
    statement:
      "Typed rules—not model persuasion—decide whether the workflow may advance.",
    detail: "Every observed value and threshold is inspectable.",
    evidenceStage: "gate" as InvestigationStage,
  },
  {
    title: "Human authorization",
    kicker: "06 / AUTHORITY",
    statement: "Recommendation and permission remain separate events.",
    detail: "No model can authorize field action.",
    evidenceStage: "authorization" as InvestigationStage,
  },
  {
    title: "The trace proves why",
    kicker: "07 / REPLAY",
    statement:
      "Sources, outputs, rules, and authorization replay in one durable record.",
    detail: "The trace contains structured events, not private reasoning.",
    evidenceStage: "dossier" as InvestigationStage,
  },
] as const;

export function PresentationController() {
  const [stageIndex, setStageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showDetails, setShowDetails] = useState(true);
  const [fullscreenHint, setFullscreenHint] = useState(false);
  const stage = PRESENTATION_STAGES[stageIndex];

  const reset = () => {
    setIsPlaying(false);
    setStageIndex(0);
    setShowDetails(true);
    setFullscreenHint(false);
  };

  const next = () => {
    setStageIndex((current) => {
      if (current >= PRESENTATION_STAGES.length - 1) {
        setIsPlaying(false);
        return current;
      }
      return current + 1;
    });
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.code === "Space") {
        event.preventDefault();
        setIsPlaying((current) => !current);
        return;
      }

      switch (event.key.toLowerCase()) {
        case "r":
          reset();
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
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setTimeout(next, STAGE_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [isPlaying, stageIndex]);

  return (
    <main className="presentation-shell">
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
        <span>GW-SC-07 · ALLEGHENY, PA · GENERALIZED</span>
      </header>

      <section className="presentation-stage" aria-live="polite">
        <div className="presentation-copy">
          <p>{stage.kicker}</p>
          <h1>{stage.title}</h1>
          <blockquote>{stage.statement}</blockquote>
          {showDetails && <small>{stage.detail}</small>}
        </div>

        <div className="presentation-visual" data-stage-index={stageIndex}>
          {stageIndex <= 3 && (
            <EvidenceLens
              variant="presentation"
              stage={stage.evidenceStage}
              showLabels={showDetails}
            />
          )}
          {stageIndex === 4 && <PolicyLedger stage="gate" />}
          {stageIndex === 5 && (
            <HumanAuthorization gateReached approved={false} />
          )}
          {stageIndex === 6 && <TraceLedger stage="dossier" approved />}
        </div>
      </section>

      <footer className="presentation-controls">
        <div
          className="presentation-progress"
          aria-label={`Stage ${stageIndex + 1} of 7`}
        >
          {PRESENTATION_STAGES.map((item, index) => (
            <button
              type="button"
              className={
                index === stageIndex
                  ? "is-active"
                  : index < stageIndex
                    ? "is-complete"
                    : ""
              }
              onClick={() => {
                setStageIndex(index);
                setIsPlaying(false);
              }}
              aria-label={`Open stage ${index + 1}: ${item.title}`}
              key={item.title}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
            </button>
          ))}
        </div>
        <div className="keyboard-legend" aria-label="Keyboard controls">
          <button
            type="button"
            onClick={() => setIsPlaying((current) => !current)}
          >
            <kbd>Space</kbd> {isPlaying ? "Pause" : "Play"}
          </button>
          <button type="button" onClick={reset}>
            <kbd>R</kbd> Reset
          </button>
          <button type="button" onClick={next}>
            <kbd>N</kbd> Next
          </button>
          <button
            type="button"
            onClick={() => setFullscreenHint((current) => !current)}
          >
            <kbd>F</kbd> Fullscreen
          </button>
          <button
            type="button"
            onClick={() => setShowDetails((current) => !current)}
          >
            <kbd>D</kbd> Details
          </button>
        </div>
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
