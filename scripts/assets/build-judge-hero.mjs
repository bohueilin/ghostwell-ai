import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile, stat } from "node:fs/promises";
import sharp from "sharp";

const EXPECTED_SHA =
  "f12485bba26a98ebf34c92970aac4bbe285838dd7d52c23f1d62f18e4e42f738";
const source = process.argv[2];

if (!source) throw new Error("Pass the absolute owner-supplied PNG path.");

const bytes = await readFile(source);
const actual = createHash("sha256").update(bytes).digest("hex");
if (actual !== EXPECTED_SHA) throw new Error(`Unexpected hero SHA: ${actual}`);

await mkdir("visuals", { recursive: true });
await mkdir("public/visuals", { recursive: true });
await copyFile(source, "visuals/ghostwell-cinematic-hero-v1.png");
await copyFile(
  source,
  "public/visuals/ghostwell-cinematic-hero-fallback-v1.png",
);

await sharp(bytes)
  .resize(1600, 900, { fit: "fill" })
  .avif({ quality: 58, effort: 6 })
  .toFile("public/visuals/ghostwell-cinematic-hero-wide-v1.avif");
await sharp(bytes)
  .resize(1600, 900, { fit: "fill" })
  .webp({ quality: 82 })
  .toFile("public/visuals/ghostwell-cinematic-hero-wide-v1.webp");

const mobile = sharp(bytes).extract({
  left: 330,
  top: 0,
  width: 1255,
  height: 941,
});
await mobile
  .clone()
  .resize(1200, 900, { fit: "fill" })
  .avif({ quality: 58, effort: 6 })
  .toFile("public/visuals/ghostwell-cinematic-hero-mobile-v1.avif");
await mobile
  .clone()
  .resize(1200, 900, { fit: "fill" })
  .webp({ quality: 82 })
  .toFile("public/visuals/ghostwell-cinematic-hero-mobile-v1.webp");

for (const [file, max] of [
  ["public/visuals/ghostwell-cinematic-hero-wide-v1.avif", 500_000],
  ["public/visuals/ghostwell-cinematic-hero-wide-v1.webp", 800_000],
  ["public/visuals/ghostwell-cinematic-hero-mobile-v1.avif", 450_000],
  ["public/visuals/ghostwell-cinematic-hero-mobile-v1.webp", 700_000],
]) {
  if ((await stat(file)).size > max) throw new Error(`${file} exceeds ${max}`);
}
