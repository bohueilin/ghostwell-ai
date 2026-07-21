type HumanAuthorizationProps = {
  readonly gateReached: boolean;
  readonly approved: boolean;
  readonly onApprove?: () => void;
};

export function HumanAuthorization({
  gateReached,
  approved,
  onApprove,
}: HumanAuthorizationProps) {
  return (
    <section
      className="human-authorization"
      aria-labelledby="authorization-title"
    >
      <div className="human-authorization__mark" aria-hidden="true">
        H
      </div>
      <div>
        <p>HUMAN AUTHORIZATION · SEPARATE BOUNDARY</p>
        <h2 id="authorization-title">
          {approved
            ? "Authorization recorded."
            : "A person decides what happens next."}
        </h2>
        <small>
          {approved
            ? "Demo reviewer approval is included in the audit trace. Field teams still apply their own access and safety controls."
            : "The gate may recommend review. It cannot dispatch a team, approve land access, or waive field controls."}
        </small>
      </div>
      {onApprove && (
        <button
          className="authorization-control"
          type="button"
          onClick={onApprove}
          disabled={!gateReached || approved}
        >
          <span aria-hidden="true">{approved ? "✓" : "□"}</span>
          {approved ? "Approval recorded" : "Record explicit approval"}
        </button>
      )}
    </section>
  );
}
