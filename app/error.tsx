"use client";

export default function GlobalError({ reset }: { readonly reset: () => void }) {
  return (
    <main className="route-state route-state--error">
      <div className="route-state__mark" aria-hidden="true" />
      <p>SYSTEM BOUNDARY / REQUEST STOPPED</p>
      <h1>The evidence view could not be assembled.</h1>
      <p>
        No conclusion was produced. Recorded case data remains unchanged and the
        authorization boundary remains closed.
      </p>
      <button type="button" onClick={reset}>
        Retry this view
      </button>
      <a href="/investigate">Return to Recorded Demo</a>
    </main>
  );
}
