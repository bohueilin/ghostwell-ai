import type { InvestigationStage } from "@/components/investigation/presentation-models";

type EvidenceLensProps = {
  readonly variant?: "hero" | "workspace" | "dossier" | "presentation";
  readonly stage?: InvestigationStage;
  readonly showLabels?: boolean;
};

export function EvidenceLens({
  variant = "hero",
  stage = "gate",
  showLabels = true,
}: EvidenceLensProps) {
  return (
    <figure
      className={`evidence-lens evidence-lens--${variant}`}
      data-stage={stage}
      aria-labelledby={`evidence-lens-${variant}`}
    >
      <figcaption id={`evidence-lens-${variant}`} className="sr-only">
        Cross-era Evidence Lens aligning an abstract historical survey, a
        current aerial view, and a deterministic public-record relationship. The
        marked regions are hypotheses for review, not site conclusions.
      </figcaption>

      <div className="evidence-lens__archive" aria-hidden="true">
        <span className="contour contour--one" />
        <span className="contour contour--two" />
        <span className="contour contour--three" />
        <span className="survey-line survey-line--one" />
        <span className="survey-line survey-line--two" />
        <span className="map-hypothesis">
          <b>01</b>
        </span>
      </div>

      <div className="evidence-lens__current" aria-hidden="true">
        <span className="aerial-road" />
        <span className="aerial-field aerial-field--one" />
        <span className="aerial-field aerial-field--two" />
        <span className="surface-cue">
          <b>02</b>
        </span>
      </div>

      <span className="registration-seam" aria-hidden="true">
        <i />
      </span>
      <span className="registry-vector" aria-hidden="true">
        <i>03</i>
      </span>
      <span className="skeptic-path" aria-hidden="true">
        <i>ALTERNATIVE</i>
      </span>

      {showLabels && (
        <>
          <span className="lens-source lens-source--archive">
            <b>Historical map</b>
            <small>Survey sheet · 1956</small>
          </span>
          <span className="lens-source lens-source--current">
            <b>Current aerial</b>
            <small>Generalized imagery · 2025</small>
          </span>
          <span className="lens-source lens-source--records">
            <b>Public records</b>
            <small>Deterministic lookup</small>
          </span>
        </>
      )}

      <div className="lens-gate" aria-hidden="true">
        <p>POLICY PREVIEW</p>
        <span>
          <i className="result-symbol">✓</i> Evidence rules <b>6 / 6</b>
        </span>
        <span>
          <i className="result-symbol">✓</i> Disposition <b>RECOMMEND</b>
        </span>
      </div>

      <div className="lens-footnote">
        <span>SYNTHETIC DEMONSTRATION</span>
        <span>PERCEPTION ≠ PERMISSION</span>
      </div>
    </figure>
  );
}
