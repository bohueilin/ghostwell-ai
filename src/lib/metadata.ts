import type { Metadata } from "next";
import {
  DISCOVERY,
  getDiscoveryRoute,
  type DiscoveryRoute,
} from "../content/discovery";
import { getPublicCase } from "../data/case-repository";

export type PageMetadataInput = Pick<
  DiscoveryRoute,
  "title" | "description" | "path" | "imageAlt"
>;

function canonicalUrl(path: string): string {
  if (!path.startsWith("/") || path.includes("?") || path.includes("#")) {
    throw new RangeError(`Unsafe canonical path: ${path}`);
  }
  return new URL(path, `${DISCOVERY.canonicalOrigin}/`).toString();
}

function brandedTitle(title: string): string {
  return title.includes(DISCOVERY.productName)
    ? title
    : `${title} · ${DISCOVERY.productName}`;
}

export function createPageMetadata(input: PageMetadataInput): Metadata {
  const title = brandedTitle(input.title);
  const canonical = canonicalUrl(input.path);
  const socialImage = canonicalUrl("/visuals/open-graph-v3.png");

  return {
    title: { absolute: title },
    description: input.description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      siteName: DISCOVERY.productName,
      title,
      description: input.description,
      url: canonical,
      images: [
        {
          url: socialImage,
          width: 1200,
          height: 630,
          alt: input.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: input.description,
      images: [socialImage],
    },
  };
}

export function createCaseMetadata(caseId: string): Metadata {
  let publicCase;
  try {
    publicCase = getPublicCase(caseId);
  } catch {
    throw new RangeError(`Unknown public case: ${caseId}`);
  }

  return createPageMetadata(getDiscoveryRoute(`/case/${publicCase.id}`));
}

export function serializeStructuredData(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
