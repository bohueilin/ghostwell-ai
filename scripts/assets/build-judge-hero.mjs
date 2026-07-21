import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile, stat } from "node:fs/promises";
import sharp from "sharp";

const SOURCE_CONTRACT = Object.freeze({
  sha256: "f12485bba26a98ebf34c92970aac4bbe285838dd7d52c23f1d62f18e4e42f738",
  width: 1672,
  height: 941,
  channels: 3,
});

const WIDE_CROP = Object.freeze({
  left: 0,
  top: 0,
  width: 1672,
  height: 941,
});

const MOBILE_CROP = Object.freeze({
  left: 330,
  top: 0,
  width: 1255,
  height: 941,
});

const FOCAL_RING_BOUNDS = Object.freeze({
  left: 800,
  top: 330,
  right: 1276,
  bottom: 706,
});

const OUTPUT_CONTRACTS = Object.freeze([
  {
    file: "public/visuals/ghostwell-cinematic-hero-wide-v1.avif",
    sha256: "9ff34de73aeb1f531ad09f36e4f80d67f3887bbd061006475106abc6f9174fdc",
    width: 1600,
    height: 900,
    maxBytes: 500_000,
  },
  {
    file: "public/visuals/ghostwell-cinematic-hero-wide-v1.webp",
    sha256: "dff0f15fb17ce0a7251d9632c1346cab59f0624d50b3b79bbf62ee9916294463",
    width: 1600,
    height: 900,
    maxBytes: 800_000,
  },
  {
    file: "public/visuals/ghostwell-cinematic-hero-mobile-v1.avif",
    sha256: "9abf62cc4b44bfba13fbf1b4025721a57e560d69f0841540a91848d1c0bcabbf",
    width: 1200,
    height: 900,
    maxBytes: 450_000,
  },
  {
    file: "public/visuals/ghostwell-cinematic-hero-mobile-v1.webp",
    sha256: "5cc23eba4a654958008ba1d6e4ebdc4028921c1d891ed9cb97001a385c16e2f2",
    width: 1200,
    height: 900,
    maxBytes: 700_000,
  },
]);

const source = process.argv[2];

if (!source) throw new Error("Pass the absolute owner-supplied PNG path.");

function sha256(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

function assertCropContainsFocalRing(name, crop) {
  const cropRight = crop.left + crop.width;
  const cropBottom = crop.top + crop.height;
  const containsRing =
    FOCAL_RING_BOUNDS.left >= crop.left &&
    FOCAL_RING_BOUNDS.top >= crop.top &&
    FOCAL_RING_BOUNDS.right <= cropRight &&
    FOCAL_RING_BOUNDS.bottom <= cropBottom;

  if (!containsRing) {
    throw new Error(`${name} crop excludes part of the focal ring.`);
  }
}

const bytes = await readFile(source);
const actualSourceSha = sha256(bytes);
if (actualSourceSha !== SOURCE_CONTRACT.sha256) {
  throw new Error(`Unexpected hero SHA: ${actualSourceSha}`);
}

const decodedSource = await sharp(bytes)
  .raw()
  .toBuffer({ resolveWithObject: true });
const sourceIsDecodable =
  decodedSource.info.width === SOURCE_CONTRACT.width &&
  decodedSource.info.height === SOURCE_CONTRACT.height &&
  decodedSource.info.channels === SOURCE_CONTRACT.channels &&
  decodedSource.data.byteLength ===
    SOURCE_CONTRACT.width * SOURCE_CONTRACT.height * SOURCE_CONTRACT.channels;
if (!sourceIsDecodable) {
  throw new Error(
    "Owner-supplied hero does not match the locked PNG contract.",
  );
}

assertCropContainsFocalRing("Wide", WIDE_CROP);
assertCropContainsFocalRing("Mobile", MOBILE_CROP);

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

const mobile = sharp(bytes).extract(MOBILE_CROP);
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

for (const contract of OUTPUT_CONTRACTS) {
  const outputBytes = await readFile(contract.file);
  const metadata = await sharp(outputBytes).metadata();
  const size = (await stat(contract.file)).size;

  if (sha256(outputBytes) !== contract.sha256) {
    throw new Error(`${contract.file} does not match its locked derivative.`);
  }
  if (
    metadata.width !== contract.width ||
    metadata.height !== contract.height
  ) {
    throw new Error(`${contract.file} has unexpected dimensions.`);
  }
  if (size > contract.maxBytes) {
    throw new Error(`${contract.file} exceeds ${contract.maxBytes} bytes.`);
  }
}
