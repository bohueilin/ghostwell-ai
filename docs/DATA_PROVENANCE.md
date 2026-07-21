# GhostWell Demo Data Provenance

## Scope and safety boundary

GhostWell ships six generalized U.S. workflow cases for deterministic product demonstration. The case scenes, registry identifiers, and resolver positions are demonstration fixtures. They do not identify or depict real wells, field-confirmed sites, or authorized field destinations.

Public case data exposes county, state, and country only. Synthetic resolver positions live in clearly named `.server.ts` modules and are never serialized into `data/cases/**` or `public/demo/**`.

The strongest machine disposition is `FIELD_VERIFICATION_RECOMMENDED`. A recorded output never confirms a well, infers a hazard from RGB imagery, authorizes a site visit, or replaces human approval.

## Provenance labels

Every evidence asset and recorded output resolves to exactly one of these labels in [`data/provenance.json`](../data/provenance.json):

| Label                     | Meaning in this package                                                                                                                 |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `Real public source`      | An official public source used for factual or dataset context. No source imagery or site-level row is redistributed.                    |
| `Curated derivative`      | A GhostWell registry fixture shaped by public dataset vocabulary, with invented identifiers and shifted/invented server-only positions. |
| `Synthetic demonstration` | Original GhostWell SVG artwork, model-compatible PNG derivatives, or reference geometry that depicts no real site.                      |
| `Recorded model output`   | A deterministic, manually authored structured replay fixture. It is not a live response and contains no private chain of thought.       |

`Live model output` is intentionally absent from the recorded data pack.

## Verified official sources

Sources were accessed on **2026-07-20**. Only official U.S. Geological Survey sources were used for external dataset and usage facts.

| Source                                          | Direct URL                                                                                                                            | Usage/license note                                                                                                                                                                                                                                                                                       | GhostWell transformation/use                                                                                                                          |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| USGS DOW data release, Grove and Merrill (2022) | [DOI 10.5066/P91PJETI](https://doi.org/10.5066/P91PJETI)                                                                              | The [official USGS data-release page](https://www.usgs.gov/data/united-states-documented-unplugged-orphaned-oil-and-gas-well-dataset) marks the work **CC0 1.0 Universal**. Credit is retained.                                                                                                          | Used for documented-record vocabulary and registry context only. No dataset file, row, identifier, or position was downloaded or reproduced.          |
| USGS DOW Dataset Viewer                         | [Official viewer description](https://www.usgs.gov/tools/united-states-documented-unplugged-orphaned-oil-and-gas-well-dataset-viewer) | Official federal webpage; no viewer image or data export is redistributed.                                                                                                                                                                                                                               | Supports the high-level description of a documented unplugged orphaned-well registry. The `gw-documented-duplicate` scene remains entirely synthetic. |
| USGS Data Report 1167                           | [Analysis of the United States documented unplugged orphaned oil and gas well dataset](https://pubs.usgs.gov/publication/dr1167/full) | USGS-authored report. The general [USGS copyright FAQ](https://www.usgs.gov/faqs/are-usgs-reportspublications-copyrighted) says USGS-authored data and information are generally U.S. public-domain works and asks for attribution, while warning that separately marked third-party content may differ. | Methodology context only. No figure, map, proprietary IHS Markit information, or report excerpt is embedded in GhostWell assets.                      |

The explicit CC0 statement on the DOW data-release page is the controlling usage note for that source. The broader USGS public-domain policy does not override any separately identified third-party right.

## Six-case pack

| Case                      | Public location                | Archetype                                         | Recorded disposition             | Registry fixture                                              | Evidence assets                                                            |
| ------------------------- | ------------------------------ | ------------------------------------------------- | -------------------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `gw-strong-candidate`     | Allegheny County, Pennsylvania | Strong archive cue plus plausible modern cue      | `FIELD_VERIFICATION_RECOMMENDED` | No sample record inside 500 m                                 | Two synthetic PNG derivatives; SVG sources retained                        |
| `gw-documented-duplicate` | Noble County, Ohio             | Documented duplicate / record echo                | `DESK_REVIEW`                    | One shifted sample record inside 100 m; two inside 500 m      | Two synthetic PNG derivatives; SVG sources retained; USGS DOW context only |
| `gw-aerial-confounder`    | Osage County, Oklahoma         | Weak archive cue plus ordinary aerial alternative | `REJECTED`                       | `NO_DATA` demonstration path                                  | Two synthetic PNG derivatives; SVG sources retained                        |
| `gw-poor-modern-imagery`  | Kern County, California        | Strong archive cue, unusable modern view          | `DESK_REVIEW`                    | One shifted sample record between 100 m and 500 m             | Two synthetic PNG derivatives; SVG sources retained                        |
| `gw-negative-control`     | Kimball County, Nebraska       | Negative control                                  | `REJECTED`                       | No sample record inside 500 m                                 | Two synthetic PNG derivatives; SVG sources retained                        |
| `gw-disagreement`         | Campbell County, Wyoming       | Specialist disagreement                           | `REJECTED`                       | One low-quality shifted sample record between 100 m and 500 m | Two synthetic PNG derivatives; SVG sources retained                        |

County/state labels provide geographic variety without publishing a target. The counties are contextual labels only; the scenes and server positions are not representations of those counties.

## Asset construction and disclosure

The twelve public evidence scenes under `public/demo/cases/` are original lightweight SVG illustrations built from geometric primitives. Each image carries a visible `SYNTHETIC DEMONSTRATION` banner and a footer stating that it is not documentary map, satellite, aircraft, or field evidence.

For live model compatibility, every model-bound case reference points to a 1600x1040 PNG rasterized from its checked-in SVG source. The SVG files remain as resolution-independent presentation and source artifacts. Rasterization adds no new scene content and does not change the provenance label.

No generated or synthetic image poses as a public-source crop. No asset contains a real coordinate, source-record identifier, map tile, stock image, third-party photograph, or hidden location metadata.

`data/reference/gw-strong-candidate-mask.svg` is an original binary mask for evaluation-plumbing tests. It is not model-visible during the recorded investigation and does not correspond to a real site.

## Registry derivation and resolver policy

`data/registry/records.json` is a public-safe index. It contains only synthetic IDs, case IDs, generalized regions, and named threshold scenarios. The values used for distance calculation are isolated in:

- `src/data/server/cases.server.ts`
- `src/data/server/registry-records.server.ts`
- `src/data/case-repository.server.ts`
- `src/geo/registry-resolver.server.ts`

Those values are invented or shifted solely to exercise deterministic behavior. They are not copied from the DOW release and are not field destinations.

The resolver uses Haversine distance over server-only positions and applies these deterministic bands:

| Nearest sample-record distance           | Relationship                      |
| ---------------------------------------- | --------------------------------- |
| No usable registry data                  | `NO_DATA`                         |
| 0–100 m, inclusive                       | `POSSIBLE_DUPLICATE`              |
| More than 100 m through 500 m, inclusive | `AMBIGUOUS`                       |
| More than 500 m                          | `NO_DOCUMENTED_MATCH_WITHIN_100M` |

Counts inside 100 m and 500 m are returned independently. A registry relationship is evidence context, not authorization.

## Recorded outputs

The six files under `public/demo/recorded/` are deterministic replay fixtures labeled `Recorded model output`. Each file contains only typed observations, source references, finite confidence values, a deterministic registry result, a skeptic verdict, and a safe gate summary.

The fixtures were manually authored for predictable judging and are not claimed to be transcripts of a live GPT run. They contain no raw prompt, hidden reference, private chain of thought, exact position, secret, or unsupported hazard claim.

The `gw-disagreement` fixture records `REJECTED`, not `DESK_REVIEW`: its historical score is `0.71`, below the authoritative G-02 threshold of `0.75`. Specialist disagreement remains visible, but it cannot weaken or bypass deterministic rejection policy.

These public JSON files are **adapter inputs**, not direct model-contract payloads. They intentionally retain demo-only metadata such as provenance artifact IDs and expected dispositions. The recorded specialist status `complete` is replay vocabulary; the integration adapter is responsible for mapping it to the domain model status `completed` and validating the resulting shared schema before runtime use.

## Validation

Run:

```bash
node scripts/data/validate-data.mjs
npm test -- tests/data/cases.test.ts tests/geo/haversine.test.ts
```

The validator checks:

- exactly six required archetypes and unique case IDs;
- county/state/country-only public location objects;
- allowed provenance labels and complete source fields;
- case asset source IDs against per-case and global provenance;
- artifact existence and manifest consistency;
- model-bound image media types, extensions, and raster file signatures;
- recorded output identity and allowed dispositions;
- case and recorded expectations against the authoritative deterministic gate in the test suite;
- the sanitized registry source chain; and
- absence of `lat`, `lon`, `lng`, `coordinate`, or equivalent keys from public case and recorded JSON.

## Residual data and licensing risks

1. **Source drift:** USGS may revise the DOW release, viewer, metadata, or presentation. Re-check the official rights and metadata pages before replacing context or incorporating any row-level source data.
2. **State-source variation:** The DOW release compiles state-originated records with differing definitions and quality. GhostWell does not treat the national dataset as field verification or as approval from a regulator.
3. **Synthetic-location misunderstanding:** Checked-in server values could be mistaken for destinations if copied out of context. The `.server.ts` naming, code comments, public-key validator, and documentation are deliberate safeguards.
4. **Recorded-output interpretation:** A recorded fixture demonstrates product flow, not model performance or factual accuracy on a real case. UI must preserve the visible provenance label.
5. **Future asset substitution:** Any later real crop or photograph requires a new source-level rights review, direct attribution, acquisition date, transformation note, and public-location safety review before inclusion.
