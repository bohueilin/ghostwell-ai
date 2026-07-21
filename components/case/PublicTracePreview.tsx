const PUBLIC_TRACE_EVENTS = [
  { label: "Historical source inspected", kind: "SOURCE" },
  { label: "Aerial source inspected", kind: "SOURCE" },
  { label: "Registry relationship computed", kind: "DETERMINISTIC" },
  { label: "Skeptic challenge recorded", kind: "CHALLENGE" },
  { label: "Policy disposition recorded", kind: "POLICY" },
] as const;

export function PublicTracePreview() {
  return (
    <section
      className="public-trace-preview"
      aria-labelledby="trace-preview-title"
    >
      <header>
        <div>
          <p>PUBLIC-SAFE EVENT SEQUENCE</p>
          <h2 id="trace-preview-title">Trace preview</h2>
        </div>
        <p>
          Recorded evidence and policy events only. Authorization and mission
          events remain server-gated.
        </p>
      </header>
      <ol>
        {PUBLIC_TRACE_EVENTS.map((event, index) => (
          <li key={event.label}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <small>{event.kind}</small>
              <strong>{event.label}</strong>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
