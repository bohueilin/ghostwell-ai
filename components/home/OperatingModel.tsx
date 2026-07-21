const OPERATING_STEPS = [
  {
    title: "Reconcile evidence",
    description: "Align historical maps, aerial imagery, and public records.",
  },
  {
    title: "Inspect and challenge",
    description:
      "Bounded specialists inspect independently; typed validation verifies evidence integrity, and the Skeptic must produce the strongest alternative.",
  },
  {
    title: "Apply policy",
    description:
      "Deterministic rules expose inputs, thresholds, rationales, and disposition.",
  },
  {
    title: "Authorize and prove",
    description:
      "A human records a separate scoped event; the trace preserves the sequence.",
  },
] as const;

export function OperatingModel() {
  return (
    <section
      className="operating-model"
      aria-labelledby="operating-model-title"
    >
      <header className="operating-model__heading">
        <p>THE OPERATING MODEL</p>
        <h2 id="operating-model-title">
          Evidence advances through explicit boundaries.
        </h2>
      </header>
      <ol className="operating-model__steps">
        {OPERATING_STEPS.map((step, index) => (
          <li key={step.title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
