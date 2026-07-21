export default function DossierLoading() {
  return (
    <main className="route-state route-state--paper" aria-busy="true">
      <div className="route-state__mark" aria-hidden="true" />
      <p>EVIDENCE DOSSIER / ASSEMBLING TRACE</p>
      <h1>Linking sources, rules, and authorization events.</h1>
      <div className="loading-rule" role="status">
        <span />
        <span />
        <span />
      </div>
      <small>The dossier renders only from validated structured events.</small>
    </main>
  );
}
