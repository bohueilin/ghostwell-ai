import Link from "next/link";
import { PRODUCT_COPY } from "@/src/content/product-copy";
import { getPublicCase } from "@/src/data/case-repository";
import { loadRecordedInvestigation } from "@/src/server/recorded/provider";

const CASE_ID = "gw-strong-candidate";

export function WorkedCasePreview() {
  const publicCase = getPublicCase(CASE_ID);
  const recorded = loadRecordedInvestigation(CASE_ID);
  const location = `${publicCase.publicLocation.county}, ${publicCase.publicLocation.state}`;

  return (
    <section
      className="worked-case-preview"
      aria-labelledby="worked-case-title"
    >
      <div className="worked-case-preview__heading">
        <p>
          <span>{PRODUCT_COPY.publicCaseLabel}</span>
          <span aria-hidden="true"> / GW-SC-07</span>
        </p>
        <h2 id="worked-case-title">{publicCase.title}</h2>
        <span>{location}</span>
        <p>{publicCase.summary}</p>
      </div>

      <dl className="worked-case-preview__facts">
        <div>
          <dt>Recorded disposition</dt>
          <dd>{recorded.expectedDisposition}</dd>
        </div>
        <div>
          <dt>Registry relationship</dt>
          <dd>{recorded.registryResult.relationship}</dd>
        </div>
        <div className="worked-case-preview__challenge">
          <dt>Skeptic&apos;s strongest alternative</dt>
          <dd>{recorded.skepticFinding.strongestNonWellAlternative}</dd>
        </div>
      </dl>

      <div className="worked-case-preview__action">
        <p>
          <strong>Recommendation is not authorization.</strong> A human must
          separately authorize any field action.
        </p>
        <Link className="button button--primary" href={`/case/${CASE_ID}`}>
          View the worked case <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
