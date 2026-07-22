import { DISCOVERY } from "@/src/content/discovery";

export function DiscoveryFaq() {
  return (
    <section className="discovery-faq" aria-labelledby="discovery-faq-title">
      <header className="discovery-faq__heading">
        <p>DISCOVERY / TRUST BOUNDARIES</p>
        <h2 id="discovery-faq-title">Questions judges ask</h2>
        <p>
          Concise answers grounded in the same public claims used by the
          product, metadata, and machine-readable summaries.
        </p>
      </header>
      <div className="discovery-faq__list">
        {DISCOVERY.faq.map((item, index) => (
          <article key={item.question}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{item.question}</h3>
              <p>{item.answer}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
