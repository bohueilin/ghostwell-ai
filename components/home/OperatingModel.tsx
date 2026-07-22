import { DISCOVERY } from "@/src/content/discovery";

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
        {DISCOVERY.workflow.map((step, index) => (
          <li key={step.name}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{step.name}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
