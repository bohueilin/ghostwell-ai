export default function InvestigationLoading() {
  return (
    <main className="route-state route-state--loading" aria-busy="true">
      <div className="route-state__mark" aria-hidden="true" />
      <p>RECORDED DEMO / LOADING SOURCES</p>
      <h1>Preparing the investigation instrument.</h1>
      <div
        className="loading-ledger"
        role="status"
        aria-label="Loading recorded case sources"
      >
        <span>
          <i /> Historical source
        </span>
        <span>
          <i /> Current source
        </span>
        <span>
          <i /> Public records
        </span>
      </div>
      <small>Source boundaries remain closed until validation completes.</small>
    </main>
  );
}
