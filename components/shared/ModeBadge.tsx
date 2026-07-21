type ModeBadgeProps = {
  readonly mode: "recorded" | "live";
  readonly detailed?: boolean;
};

export function ModeBadge({ mode, detailed = false }: ModeBadgeProps) {
  const isRecorded = mode === "recorded";
  const title = isRecorded ? "Recorded Demo" : "Live GPT-5.6";
  const detail = isRecorded
    ? "Replaying validated structured outputs."
    : "Analyzing selected evidence now.";

  return (
    <span className={`mode-badge mode-badge--${mode}`}>
      <span className="mode-badge__signal" aria-hidden="true" />
      <span>
        <strong>{title}</strong>
        {detailed && <small>{detail}</small>}
      </span>
    </span>
  );
}
