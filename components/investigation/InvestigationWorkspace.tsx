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
import {
  generateMission,
  recordApproval,
  RuntimeApiError,
  startInvestigation,
  type ApprovalApiResult,
  type InvestigationApiResult,
  type MissionApiResult,
} from "../../src/client/runtime-api";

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
  const [requestPending, setRequestPending] = useState(false);
  const [approvalPending, setApprovalPending] = useState(false);
  const [runtimeResult, setRuntimeResult] =
    useState<InvestigationApiResult | null>(null);
  const [approvalResult, setApprovalResult] =
    useState<ApprovalApiResult | null>(null);
  const [missionResult, setMissionResult] = useState<MissionApiResult | null>(
    null,
  );
  const [runtimeError, setRuntimeError] = useState<{
    readonly code: string;
    readonly message: string;
  } | null>(null);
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
  const approved = approvalResult !== null;
  const gateResult = runtimeResult?.run.gateResult;
  const gateReached =
    gateResult !== undefined && stageIndex >= STAGE_SEQUENCE.indexOf("gate");
  const approvalAllowed =
    gateReached && gateResult.disposition === "FIELD_VERIFICATION_RECOMMENDED";
  const dossierReady = missionResult !== null;

  useEffect(() => {
    if (!isRunning) return;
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
  }, [isRunning, stage]);

  const reset = () => {
    setStage("sources");
    setIsRunning(false);
    setRequestPending(false);
    setApprovalPending(false);
    setRuntimeResult(null);
    setApprovalResult(null);
    setMissionResult(null);
    setRuntimeError(null);
    setActiveTab("Lens");
    setOverlayVisible(true);
  };

  const selectCase = (id: string) => {
    setActiveId(id);
    reset();
  };

  const nextStage = () => {
    if (runtimeResult === null) return;
    setIsRunning(false);
    setStage((current) => {
      const currentIndex = STAGE_SEQUENCE.indexOf(current);
      if (current === "gate" && !approved) return current;
      return STAGE_SEQUENCE[
        Math.min(currentIndex + 1, STAGE_SEQUENCE.length - 1)
      ];
    });
  };

  const runInvestigation = async () => {
    setRequestPending(true);
    setRuntimeError(null);
    setRuntimeResult(null);
    setApprovalResult(null);
    setMissionResult(null);
    setStage("sources");
    setIsRunning(false);
    try {
      const result = await startInvestigation({ caseId: activeCase.id, mode });
      setRuntimeResult(result);
      if (result.run.stage === "FAILED") {
        setRuntimeError({
          code: result.run.failure?.code ?? "INVESTIGATION_FAILED",
          message:
            result.run.failure?.safeMessage ??
            "The investigation stopped safely before policy evaluation.",
        });
        return;
      }
      setIsRunning(true);
    } catch (error) {
      setRuntimeError({
        code:
          error instanceof RuntimeApiError
            ? error.code
            : "INVESTIGATION_FAILED",
        message:
          error instanceof RuntimeApiError
            ? error.message
            : "The investigation stopped safely before completion.",
      });
    } finally {
      setRequestPending(false);
    }
  };

  const approve = async () => {
    if (!approvalAllowed || runtimeResult === null || approvalPending) return;
    setApprovalPending(true);
    setRuntimeError(null);
    try {
      const approval = await recordApproval(runtimeResult.run.id);
      setApprovalResult(approval);
      setStage("authorization");
      const mission = await generateMission(
        runtimeResult.run.id,
        approval.approval.id,
      );
      setMissionResult(mission);
    } catch (error) {
      setRuntimeError({
        code:
          error instanceof RuntimeApiError
            ? error.code
            : "MISSION_GENERATION_FAILED",
        message:
          error instanceof RuntimeApiError
            ? error.message
            : "The human event or mission brief was not recorded.",
      });
    } finally {
      setApprovalPending(false);
    }
  };

  return (
    <main className="investigation-shell" id="main-content">
      <header className="command-strip">
        <BrandMark tone="dark" />
        <div className="command-case">
          <span>ACTIVE CASE</span>
          <b>{activeCase.displayId}</b>
          <small>{activeCase.location}</small>
        </div>
        <div className="mode-switch" aria-label="Investigation mode">
          <button
            type="button"
            className={mode === "recorded" ? "is-active" : ""}
            aria-pressed={mode === "recorded"}
            onClick={() => {
              if (mode !== "recorded") reset();
              setMode("recorded");
            }}
          >
            Recorded Demo
          </button>
          <button
            type="button"
            className={mode === "live" ? "is-active" : ""}
            aria-pressed={mode === "live"}
            onClick={() => {
              if (mode !== "live") reset();
              setMode("live");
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

      {mode === "live" && runtimeResult === null && (
        <section
          className={`no-key-state ${runtimeError ? "is-error" : ""}`}
          role={runtimeError ? "alert" : "status"}
        >
          <span aria-hidden="true">
            {runtimeError ? runtimeError.code : "SERVER / OPT-IN"}
          </span>
          <div>
            <b>
              {runtimeError
                ? runtimeError.message
                : "Live GPT-5.6 runs only when server configuration is available."}
            </b>
            <p>
              {runtimeError
                ? "No live result was simulated or substituted. Recorded Demo remains available."
                : "Start the investigation to check the server path. The API key is never sent to this browser."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              reset();
              setMode("recorded");
            }}
          >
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
            disabled={runtimeResult === null || index > stageIndex}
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
          <p>
            GHOSTWELL /{" "}
            {mode === "recorded" ? "RECORDED CASEWORK" : "LIVE ANALYSIS"}
          </p>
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
                    <b>{item.displayId}</b>
                    <small>{item.provenance}</small>
                  </span>
                  <strong>{item.location}</strong>
                  <span className="case-output-label">{item.outputLabel}</span>
                  <span className="case-years">
                    <i>{item.eras[0]}</i>
                    <span aria-hidden="true">→</span>
                    <i>{item.eras[1]}</i>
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

          {runtimeResult?.run.stage === "FAILED" ? (
            <div className="source-error-state" role="alert">
              <span className="source-error-state__code">
                {runtimeResult.run.failure?.code ?? "RUN / STOPPED"}
              </span>
              <h2>The run stopped before a conclusion.</h2>
              <p>
                {runtimeResult.run.failure?.safeMessage ??
                  "No conclusion was produced and the policy gate remains closed."}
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
                  focus={
                    activeTab === "Historical"
                      ? "historical"
                      : activeTab === "Current"
                        ? "current"
                        : activeTab === "Reference"
                          ? "reference"
                          : "lens"
                  }
                  historicalAsset={activeCase.historicalAsset}
                  currentAsset={activeCase.currentAsset}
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

        <AgentRail stage={stage} run={runtimeResult?.run} />
      </div>

      <section
        className="run-console"
        aria-label={`${mode === "recorded" ? "Recorded" : "Live"} investigation controls`}
        aria-busy={requestPending}
      >
        <div className="run-state" aria-live="polite">
          <span
            className={isRunning || requestPending ? "is-running" : ""}
            aria-hidden="true"
          />
          <div>
            <b>
              {requestPending
                ? `${mode === "recorded" ? "Recorded" : "Live GPT-5.6"} investigation starting`
                : isRunning
                  ? `${mode === "recorded" ? "Recorded events" : "Validated live results"} in progress`
                  : runtimeError
                    ? "Run stopped safely"
                    : STAGE_LABELS[stage]}
            </b>
            <small>
              {requestPending
                ? "Server-side specialists, deterministic tools, and policy boundaries are executing."
                : isRunning
                  ? "Validated structured outputs are replaying in deterministic order."
                  : stage === "gate" && !approvalAllowed
                    ? "The server gate is complete. This disposition does not permit mission generation."
                    : stage === "gate" && !approved
                      ? "The gate is complete. A separate human event is required."
                      : dossierReady
                        ? "The server recorded approval and generated a bounded mission brief."
                        : "Controls remain available for inspection and replay."}
            </small>
          </div>
        </div>
        <div className="run-controls">
          <button
            className="control-primary"
            type="button"
            onClick={() => {
              if (runtimeResult === null) {
                void runInvestigation();
                return;
              }
              setIsRunning((current) => !current);
            }}
            disabled={
              requestPending ||
              stage === "gate" ||
              stage === "authorization" ||
              stage === "dossier"
            }
          >
            {requestPending
              ? "Starting investigation…"
              : isRunning
                ? "Pause replay"
                : runtimeResult === null
                  ? mode === "recorded"
                    ? "Run recorded investigation"
                    : "Run live GPT-5.6 investigation"
                  : stage === "authorization" || stage === "dossier"
                    ? "Investigation complete"
                    : "Resume replay"}
          </button>
          <button
            className="control-tertiary"
            type="button"
            onClick={nextStage}
            disabled={
              runtimeResult === null ||
              (!isRunning && stage === "sources") ||
              stage === "authorization" ||
              stage === "dossier" ||
              (stage === "gate" && !approved)
            }
          >
            Next stage
          </button>
          {dossierReady && (
            <Link
              className="control-primary"
              href={`/case/${activeCase.id}?runId=${encodeURIComponent(
                runtimeResult?.run.id ?? "",
              )}&missionId=${encodeURIComponent(missionResult.mission.id)}`}
            >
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
        <PolicyLedger
          stage={stage}
          gateResult={runtimeResult?.run.gateResult}
        />
        <HumanAuthorization
          gateReached={gateReached}
          approvalAllowed={approvalAllowed}
          approved={approved}
          onApprove={approve}
          pending={approvalPending}
        />
      </div>
      <TraceLedger stage={stage} approved={approved} />
    </main>
  );
}
