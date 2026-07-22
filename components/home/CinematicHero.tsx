import Link from "next/link";
import { DISCOVERY } from "@/src/content/discovery";

const PRODUCT_COPY = DISCOVERY.productCopy;

const HERO_ALT =
  "Conceptual illustration transitioning from a historical map into an aerial landscape with a highlighted evidence-review ring; it is not site evidence.";

export function CinematicHero() {
  return (
    <section className="cinematic-hero" aria-labelledby="cinematic-hero-title">
      <div className="cinematic-hero__copy">
        <p className="cinematic-hero__eyebrow">{PRODUCT_COPY.eyebrow}</p>
        <h1 id="cinematic-hero-title">{PRODUCT_COPY.headline}</h1>
        <p className="cinematic-hero__definition">{PRODUCT_COPY.definition}</p>
        <p className="cinematic-hero__trust">{PRODUCT_COPY.trustLine}</p>
        <div className="cinematic-hero__actions">
          <Link className="button button--primary" href="/present">
            {PRODUCT_COPY.primaryCta}
            <span aria-hidden="true">▶</span>
          </Link>
          <Link
            className="button button--quiet"
            href="/case/gw-strong-candidate"
          >
            {PRODUCT_COPY.secondaryCta}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
        <p className="cinematic-hero__disclosure">{PRODUCT_COPY.disclosure}</p>
      </div>

      <div className="cinematic-hero__media" data-hero-media>
        <picture>
          <source
            media="(max-width: 760px)"
            type="image/avif"
            srcSet="/visuals/ghostwell-cinematic-hero-mobile-v1.avif"
          />
          <source
            media="(max-width: 760px)"
            type="image/webp"
            srcSet="/visuals/ghostwell-cinematic-hero-mobile-v1.webp"
          />
          <source
            type="image/avif"
            srcSet="/visuals/ghostwell-cinematic-hero-wide-v1.avif"
          />
          <source
            type="image/webp"
            srcSet="/visuals/ghostwell-cinematic-hero-wide-v1.webp"
          />
          <img
            className="cinematic-hero__image"
            src="/visuals/ghostwell-cinematic-hero-fallback-v1.png"
            alt={HERO_ALT}
            width={1672}
            height={941}
            decoding="async"
            fetchPriority="high"
          />
        </picture>
        <span className="cinematic-hero__scrim" aria-hidden="true" />
        <p className="cinematic-hero__conceptual">
          {PRODUCT_COPY.conceptualLabel}
        </p>
      </div>
    </section>
  );
}
