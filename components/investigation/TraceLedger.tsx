import {
  STAGE_SEQUENCE,
  TRACE_STEPS,
  type InvestigationStage,
} from "@/components/investigation/presentation-models";

type TraceLedgerProps = {
  readonly stage: InvestigationStage;
  readonly approved?: boolean;
  readonly publicPreview?: boolean;
};

export function TraceLedger({
  stage,
  approved = false,
  publicPreview = false,
}: TraceLedgerProps) {
  const activeIndex = STAGE_SEQUENCE.indexOf(stage);

  return (
    <section className="trace-ledger" aria-label="Replayable audit trace">
      <header>
        <span>AUDIT TRACE</span>
        <b>
          {publicPreview
            ? "POLICY TRACE COMPLETE · AUTHORIZATION PENDING"
            : "STRUCTURED EVENTS · NO PRIVATE REASONING"}
        </b>
      </header>
      <ol>
        {TRACE_STEPS.map((step, index) => {
          const authorizationPending = publicPreview && step === "authorize";
          const governedRecordWithheld = publicPreview && step === "dossier";
          const complete = publicPreview
            ? index < STAGE_SEQUENCE.indexOf("authorization")
            : step === "authorize"
              ? approved && index <= activeIndex
              : index < activeIndex;
          const active =
            authorizationPending || (!publicPreview && index === activeIndex);
          return (
            <li
              className={
                complete
                  ? "is-complete"
                  : active
                    ? "is-active"
                    : governedRecordWithheld
                      ? "is-withheld"
                      : ""
              }
              key={step}
            >
              <span aria-hidden="true">
                {complete ? "✓" : String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <b>{step}</b>
                <small>
                  {authorizationPending
                    ? "AUTHORIZATION PENDING"
                    : governedRecordWithheld
                      ? "GOVERNED RECORD WITHHELD"
                      : complete
                        ? `T+0${index + 1}:2${index}`
                        : active
                          ? "CURRENT"
                          : "PENDING"}
                </small>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
