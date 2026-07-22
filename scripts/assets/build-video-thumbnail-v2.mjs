#!/usr/bin/env node

import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import sharp from "sharp";

const SVG_PATH = "visuals/video-thumbnail-v4.svg";
const HERO_PATH = "public/visuals/ghostwell-cinematic-hero-wide-v1.webp";
const OUTPUT_PATH = "submission/VIDEO_THUMBNAIL_V2.png";
const HERO_REFERENCE =
  "../public/visuals/ghostwell-cinematic-hero-wide-v1.webp";
const HERO_SHA256 =
  "dff0f15fb17ce0a7251d9632c1346cab59f0624d50b3b79bbf62ee9916294463";
const REQUIRED_TEXT = Object.freeze([
  "GHOSTWELL AI",
  "Find what the map forgot.",
  "90-second evidence tour",
]);

function sha256(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

const [svgBytes, heroBytes] = await Promise.all([
  readFile(SVG_PATH),
  readFile(HERO_PATH),
]);
const svg = svgBytes.toString("utf8");

if (sha256(heroBytes) !== HERO_SHA256) {
  throw new Error("The cinematic hero derivative does not match its lock.");
}
if (!svg.includes('viewBox="0 0 1280 720"')) {
  throw new Error("Thumbnail SVG must retain the 1280x720 viewBox.");
}
if (!svg.includes(HERO_REFERENCE)) {
  throw new Error("Thumbnail SVG must use the checked-in cinematic hero.");
}
const textElementCount = (svg.match(/<text\b/g) ?? []).length;
if (
  textElementCount !== 3 ||
  REQUIRED_TEXT.some((text) => !svg.includes(text))
) {
  throw new Error(
    "Thumbnail SVG must contain exactly the three approved texts.",
  );
}

const decodedHero = await sharp(heroBytes).png().toBuffer();
const heroDataUri = `data:image/png;base64,${decodedHero.toString("base64")}`;
const renderableSvg = svg.replace(HERO_REFERENCE, heroDataUri);
await sharp(Buffer.from(renderableSvg))
  .png({ compressionLevel: 9, adaptiveFiltering: false, palette: false })
  .toFile(OUTPUT_PATH);

const outputBytes = await readFile(OUTPUT_PATH);
const metadata = await sharp(outputBytes).metadata();
if (metadata.width !== 1280 || metadata.height !== 720) {
  throw new Error("Generated thumbnail must be exactly 1280x720.");
}

process.stdout.write(
  `${OUTPUT_PATH}\nwidth=${metadata.width}\nheight=${metadata.height}\nsha256=${sha256(outputBytes)}\n`,
);
