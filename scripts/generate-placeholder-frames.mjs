import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const TOTAL_FRAMES = 240;
const WIDTH = 1920;
const HEIGHT = 1080;
const OUTPUT_DIR = join(process.cwd(), "public", "frames", "mannequin");

async function generateFrame(index) {
  const progress = index / (TOTAL_FRAMES - 1);
  const rotation = progress * 360;

  const centerX = WIDTH / 2 + Math.sin((rotation * Math.PI) / 180) * 80;
  const silhouetteOpacity =
    0.15 + Math.abs(Math.sin((rotation * Math.PI) / 180)) * 0.1;

  const particles = Array.from({ length: 60 }, (_, i) => {
    const x = (i * 137) % WIDTH;
    const y = (i * 89) % HEIGHT;
    const r = 1 + (i % 3);
    const opacity = 0.1 + (i % 5) * 0.05;
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="white" opacity="${opacity}"/>`;
  }).join("");

  const svg = `
    <svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="bg" cx="50%" cy="45%" r="70%">
          <stop offset="0%" stop-color="#0a0a12"/>
          <stop offset="60%" stop-color="#030308"/>
          <stop offset="100%" stop-color="#000000"/>
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      <rect width="100%" height="100%" fill="url(#bg)"/>
      ${particles}
      <ellipse cx="${centerX}" cy="${HEIGHT * 0.42}" rx="120" ry="280" fill="white" opacity="${silhouetteOpacity}"/>
      <ellipse cx="${centerX}" cy="${HEIGHT * 0.38}" rx="50" ry="60" fill="white" opacity="${silhouetteOpacity + 0.05}"/>
      <line x1="${centerX - 40}" y1="${HEIGHT * 0.32}" x2="${centerX + 40}" y2="${HEIGHT * 0.32}"
        stroke="#f97316" stroke-width="2" opacity="0.7" filter="url(#glow)"/>
      <line x1="${centerX - 30}" y1="${HEIGHT * 0.72}" x2="${centerX + 30}" y2="${HEIGHT * 0.72}"
        stroke="#22d3ee" stroke-width="2" opacity="0.6" filter="url(#glow)"/>
      <text x="50%" y="95%" text-anchor="middle" fill="white" opacity="0.15"
        font-family="Arial, sans-serif" font-size="24" letter-spacing="8">
        FRAME ${String(index + 1).padStart(4, "0")}
      </text>
    </svg>
  `;

  return sharp(Buffer.from(svg)).webp({ quality: 80 }).toBuffer();
}

async function main() {
  await mkdir(OUTPUT_DIR, { recursive: true });
  console.log(`Generating ${TOTAL_FRAMES} placeholder frames...`);

  const batchSize = 10;
  for (let start = 0; start < TOTAL_FRAMES; start += batchSize) {
    const batch = Array.from(
      { length: Math.min(batchSize, TOTAL_FRAMES - start) },
      (_, i) => start + i
    );

    await Promise.all(
      batch.map(async (index) => {
        const buffer = await generateFrame(index);
        const filename = `frame_${String(index + 1).padStart(4, "0")}.webp`;
        await writeFile(join(OUTPUT_DIR, filename), buffer);
      })
    );

    console.log(`  ${Math.min(start + batchSize, TOTAL_FRAMES)} / ${TOTAL_FRAMES}`);
  }

  console.log("Done.");
}

main().catch(console.error);
