type HumanAuthorizationProps = {
  readonly gateReached: boolean;
  readonly approvalAllowed?: boolean;
  readonly approved: boolean;
  readonly onApprove?: () => void;
  readonly pending?: boolean;
};

export function HumanAuthorization({
  gateReached,
  approvalAllowed = gateReached,
  approved,
  onApprove,
  pending = false,
}: HumanAuthorizationProps) {
  const isBlocked = gateReached && !approvalAllowed;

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
            : isBlocked
              ? "The server disposition does not permit mission generation. The evidence remains available for desk review or rejection."
              : "The gate may recommend review. It cannot dispatch a team, approve land access, or waive field controls."}
        </small>
      </div>
      {onApprove && (
        <button
          className="authorization-control"
          type="button"
          onClick={onApprove}
          disabled={!gateReached || !approvalAllowed || approved || pending}
        >
          <span aria-hidden="true">{approved ? "✓" : "□"}</span>
          {approved
            ? "Approval recorded"
            : pending
              ? "Recording approval…"
              : "Record explicit approval"}
        </button>
      )}
    </section>
  );
}
