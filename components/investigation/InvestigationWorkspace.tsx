"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { BrandMark } from "@/components/brand/BrandMark";
import { EvidenceLens } from "@/components/evidence/EvidenceLens";
import { AgentRail } from "@/components/investigation/AgentRail";
import { HumanAuthorization } from "@/components/investigation/HumanAuthorization";
import { PolicyLedger } from "@/components/investigation/PolicyLedger";
import { TraceLedger } from "@/components/investigation/TraceLedger";
import {
  CASES,
  STAGE_LABELS,
  STAGE_SEQUENCE,
  type InvestigationStage,
} from "@/components/investigation/presentation-models";
import { ModeBadge } from "@/components/shared/ModeBadge";

type EvidenceTab = "Historical" | "Current" | "Lens" | "Reference";

const TABS: readonly EvidenceTab[] = [
  "Historical",
  "Current",
  "Lens",
  "Reference",
] as const;

export function InvestigationWorkspace() {
  const [activeId, setActiveId] = useState(CASES[0].id);
  const [stage, setStage] = useState<InvestigationStage>("sources");
  const [mode, setMode] = useState<"recorded" | "live">("recorded");
  const [activeTab, setActiveTab] = useState<EvidenceTab>("Lens");
  const [isRunning, setIsRunning] = useState(false);
  const [approved, setApproved] = useState(false);
  const [query, setQuery] = useState("");
  const [overlayVisible, setOverlayVisible] = useState(true);

  const activeCase = CASES.find((item) => item.id === activeId) ?? CASES[0];
  const filteredCases = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return CASES;
    return CASES.filter(
      (item) =>
        item.id.toLowerCase().includes(normalizedQuery) ||
        item.location.toLowerCase().includes(normalizedQuery),
    );
  }, [query]);

  const stageIndex = STAGE_SEQUENCE.indexOf(stage);
  const gateReached = stageIndex >= STAGE_SEQUENCE.indexOf("gate");
  const dossierReady =
    approved && stageIndex >= STAGE_SEQUENCE.indexOf("authorization");

  useEffect(() => {
    if (!isRunning || mode !== "recorded") return;
    if (stage === "gate" || stage === "authorization" || stage === "dossier")
      return;

    const timer = window.setTimeout(() => {
      setStage((current) => {
        const currentIndex = STAGE_SEQUENCE.indexOf(current);
        const nextStage =
          STAGE_SEQUENCE[Math.min(currentIndex + 1, STAGE_SEQUENCE.length - 1)];
        if (nextStage === "gate") setIsRunning(false);
        return nextStage;
      });
    }, 1400);

    return () => window.clearTimeout(timer);
  }, [isRunning, mode, stage]);

  const reset = () => {
    setStage("sources");
    setIsRunning(false);
    setApproved(false);
    setActiveTab("Lens");
    setOverlayVisible(true);
  };

  const selectCase = (id: string) => {
    setActiveId(id);
    reset();
  };

  const nextStage = () => {
    setIsRunning(false);
    setStage((current) => {
      const currentIndex = STAGE_SEQUENCE.indexOf(current);
      if (current === "gate" && !approved) return current;
      return STAGE_SEQUENCE[
        Math.min(currentIndex + 1, STAGE_SEQUENCE.length - 1)
      ];
    });
  };

  const approve = () => {
    if (!gateReached) return;
    setApproved(true);
    setStage("authorization");
  };

  return (
    <main className="investigation-shell">
      <header className="command-strip">
        <BrandMark tone="dark" />
        <div className="command-case">
          <span>ACTIVE CASE</span>
          <b>{activeCase.id}</b>
          <small>{activeCase.location}</small>
        </div>
        <div className="mode-switch" aria-label="Investigation mode">
          <button
            type="button"
            className={mode === "recorded" ? "is-active" : ""}
            aria-pressed={mode === "recorded"}
            onClick={() => setMode("recorded")}
          >
            Recorded Demo
          </button>
          <button
            type="button"
            className={mode === "live" ? "is-active" : ""}
            aria-pressed={mode === "live"}
            onClick={() => {
              setMode("live");
              setIsRunning(false);
            }}
          >
            Live GPT-5.6
          </button>
        </div>
        <div className="command-time" aria-live="polite">
          <span>STAGE</span>
          <b>{String(stageIndex + 1).padStart(2, "0")} / 06</b>
          <small>{STAGE_LABELS[stage]}</small>
        </div>
        <button className="command-button" type="button" onClick={reset}>
          Reset
        </button>
        <Link className="command-button" href="/present">
          Present
        </Link>
      </header>

      {mode === "live" && (
        <section className="no-key-state" role="status">
          <span aria-hidden="true">KEY / —</span>
          <div>
            <b>
              No OpenAI API key is configured. Recorded Demo remains available.
            </b>
            <p>
              Live analysis is never simulated. Return to the credential-free
              replay while server configuration is unavailable.
            </p>
          </div>
          <button type="button" onClick={() => setMode("recorded")}>
            Use Recorded Demo
          </button>
        </section>
      )}

      <div className="mobile-stage-nav" aria-label="Guided evidence sequence">
        {STAGE_SEQUENCE.slice(0, 5).map((item, index) => (
          <button
            type="button"
            className={stage === item ? "is-active" : ""}
            onClick={() => setStage(item)}
            key={item}
          >
            <span>{index + 1}</span>
            {item === "sources"
              ? "Sources"
              : item === "specialists"
                ? "Inspect"
                : item}
          </button>
        ))}
      </div>

      <div className="instrument-title">
        <div>
          <p>GHOSTWELL / RECORDED CASEWORK</p>
          <h1>Investigation instrument</h1>
        </div>
        <ModeBadge mode={mode} detailed />
      </div>

      <div className="instrument-grid">
        <aside className="case-index" aria-label="Curated case index">
          <header>
            <div>
              <span>CASE INDEX</span>
              <b>{CASES.length} DEMO CASES</b>
            </div>
            <label>
              <span className="sr-only">Search cases</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="County or case ID"
              />
            </label>
          </header>
          <div className="case-list">
            {filteredCases.length ? (
              filteredCases.map((item) => (
                <button
                  type="button"
                  className={`case-list-item ${item.id === activeCase.id ? "is-active" : ""}`}
                  aria-pressed={item.id === activeCase.id}
                  onClick={() => selectCase(item.id)}
                  key={item.id}
                >
                  <span className="case-list-item__top">
                    <b>{item.id}</b>
                    <small>{item.provenance}</small>
                  </span>
                  <strong>{item.location}</strong>
                  <span className="case-output-label">{item.outputLabel}</span>
                  <span className="case-years">
                    <i>{item.years[0]}</i>
                    <span aria-hidden="true">→</span>
                    <i>{item.years[1]}</i>
                  </span>
                  <span className="case-list-item__bottom">
                    <small>{item.difficulty}</small>
                    <small
                      className={
                        item.sourceState === "READY"
                          ? "state-ready"
                          : "state-review"
                      }
                    >
                      {item.sourceState}
                    </small>
                  </span>
                </button>
              ))
            ) : (
              <div className="empty-case-state">
                <span aria-hidden="true">⌕</span>
                <b>No cases match this view.</b>
                <p>Search by generalized county or GhostWell case ID.</p>
                <button type="button" onClick={() => setQuery("")}>
                  Clear search
                </button>
              </div>
            )}
          </div>
        </aside>

        <section
          className="evidence-stage"
          aria-label="Cross-era evidence stage"
        >
          <header className="evidence-toolbar">
            <div
              className="evidence-tabs"
              role="tablist"
              aria-label="Evidence views"
            >
              {TABS.map((tab) => {
                const disabled = tab === "Reference" && !dossierReady;
                return (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab}
                    aria-disabled={disabled}
                    disabled={disabled}
                    className={activeTab === tab ? "is-active" : ""}
                    onClick={() => setActiveTab(tab)}
                    key={tab}
                  >
                    {tab}
                    {disabled && <span>LOCKED</span>}
                  </button>
                );
              })}
            </div>
            <button
              className="overlay-toggle"
              type="button"
              aria-pressed={overlayVisible}
              onClick={() => setOverlayVisible((current) => !current)}
            >
              {overlayVisible ? "Hide callouts" : "Show callouts"}
            </button>
          </header>

          {activeCase.sourceState === "SOURCE REVIEW" ? (
            <div className="source-error-state" role="alert">
              <span className="source-error-state__code">SOURCE / TIMEOUT</span>
              <h2>One source could not be validated.</h2>
              <p>
                The evidence stage stopped before interpretation. No conclusion
                was produced and the gate remains closed.
              </p>
              <button type="button" onClick={() => selectCase(CASES[0].id)}>
                Open recorded fallback case
              </button>
            </div>
          ) : (
            <>
              <div
                className={`evidence-viewport evidence-viewport--${activeTab.toLowerCase()}`}
              >
                <EvidenceLens
                  variant="workspace"
                  stage={stage}
                  showLabels={overlayVisible}
                />
                <div className="viewport-title">
                  <span>{activeTab.toUpperCase()} VIEW</span>
                  <b>{activeCase.location}</b>
                  <small>Public location generalized</small>
                </div>
              </div>
              <dl className="source-metadata">
                <div>
                  <dt>Historical source</dt>
                  <dd>Synthetic survey composite · demonstration only</dd>
                </div>
                <div>
                  <dt>Current source</dt>
                  <dd>Generalized aerial · review-ready</dd>
                </div>
                <div>
                  <dt>Records method</dt>
                  <dd>Deterministic distance tool</dd>
                </div>
              </dl>
            </>
          )}
        </section>

        <AgentRail stage={stage} />
      </div>

      <section
        className="run-console"
        aria-label="Recorded investigation controls"
      >
        <div className="run-state" aria-live="polite">
          <span className={isRunning ? "is-running" : ""} aria-hidden="true" />
          <div>
            <b>
              {isRunning ? "Recorded events in progress" : STAGE_LABELS[stage]}
            </b>
            <small>
              {isRunning
                ? "Validated structured outputs are replaying in deterministic order."
                : stage === "gate" && !approved
                  ? "The gate is complete. A separate human event is required."
                  : "Controls remain available for inspection and replay."}
            </small>
          </div>
        </div>
        <div className="run-controls">
          <button
            className="control-primary"
            type="button"
            onClick={() => setIsRunning((current) => !current)}
            disabled={
              mode === "live" || stage === "gate" || stage === "dossier"
            }
          >
            {isRunning
              ? "Pause replay"
              : stage === "sources"
                ? "Run recorded investigation"
                : "Resume replay"}
          </button>
          <button
            className="control-tertiary"
            type="button"
            onClick={nextStage}
            disabled={
              (!isRunning && stage === "sources") ||
              stage === "dossier" ||
              (stage === "gate" && !approved)
            }
          >
            Next stage
          </button>
          {dossierReady && (
            <Link className="control-primary" href={`/case/${activeCase.id}`}>
              Open evidence dossier
            </Link>
          )}
        </div>
      </section>

      <div className="decision-boundary" aria-hidden="true">
        <span>Decision surfaces follow validated evidence</span>
        <i />
      </div>
      <div className="decision-sequence">
        <PolicyLedger stage={stage} />
        <HumanAuthorization
          gateReached={gateReached}
          approved={approved}
          onApprove={approve}
        />
      </div>
      <TraceLedger stage={stage} approved={approved} />
    </main>
  );
}
