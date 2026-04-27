#!/usr/bin/env node
// Usage: node scripts/build.js <input.yaml> [output.pptx]
// YAML schema:
//   meta: { title, subtitle, date, slug? }
//   slides:
//     - type: cover | sectionDivider | bullets | twoColumn | threeCards
//           | marketSize | bigNumber | timeline | statusGrid | team | closing
//       section?: string
//       ... (type-specific fields)

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import yaml from "js-yaml";
import PptxGenJS from "pptxgenjs";

import { LAYOUT } from "../components/tokens.js";
import { renderCover } from "../components/cover.js";
import { renderSectionDivider } from "../components/sectionDivider.js";
import { renderBullets } from "../components/bullets.js";
import { renderTwoColumn } from "../components/twoColumn.js";
import { renderThreeCards } from "../components/threeCards.js";
import { renderMarketSize } from "../components/marketSize.js";
import { renderBigNumber } from "../components/bigNumber.js";
import { renderTimeline } from "../components/timeline.js";
import { renderStatusGrid } from "../components/statusGrid.js";
import { renderTeam } from "../components/team.js";
import { renderClosing } from "../components/closing.js";
import { renderIndexPage } from "../components/indexPage.js";
import { renderCircles3 } from "../components/circles3.js";
import { renderTestimonials } from "../components/testimonials.js";
import { renderProcessSteps } from "../components/processSteps.js";
import { renderDonutChart } from "../components/donutChart.js";
import { renderPricingTable } from "../components/pricingTable.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");

const RENDERERS = {
  cover: renderCover,
  sectionDivider: renderSectionDivider,
  indexPage: renderIndexPage,
  bullets: renderBullets,
  twoColumn: renderTwoColumn,
  threeCards: renderThreeCards,
  circles3: renderCircles3,
  testimonials: renderTestimonials,
  processSteps: renderProcessSteps,
  marketSize: renderMarketSize,
  bigNumber: renderBigNumber,
  donutChart: renderDonutChart,
  timeline: renderTimeline,
  statusGrid: renderStatusGrid,
  pricingTable: renderPricingTable,
  team: renderTeam,
  closing: renderClosing,
};

const FRAMELESS_TYPES = new Set(["cover", "closing"]);

function today() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

async function main() {
  const [, , inputPath, outputPathArg] = process.argv;
  if (!inputPath) {
    console.error("Usage: node scripts/build.js <input.yaml> [output.pptx]");
    process.exit(1);
  }

  const raw = fs.readFileSync(inputPath, "utf8");
  const doc = yaml.load(raw) || {};
  const meta = doc.meta || {};
  const slides = Array.isArray(doc.slides) ? doc.slides : [];
  if (slides.length === 0) {
    console.error("No slides found in YAML");
    process.exit(1);
  }

  const slug =
    meta.slug ||
    (meta.title
      ? String(meta.title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")
      : "deck");
  const outDir = outputPathArg
    ? path.dirname(path.resolve(outputPathArg))
    : path.join(ROOT, "outputs", `${today()}_${slug}`);
  fs.mkdirSync(outDir, { recursive: true });
  const outputPath = outputPathArg
    ? path.resolve(outputPathArg)
    : path.join(outDir, "deck.pptx");

  const pres = new PptxGenJS();
  pres.defineLayout({ name: "EPOCH_16x9", width: LAYOUT.W, height: LAYOUT.H });
  pres.layout = "EPOCH_16x9";
  pres.title = meta.title || "Epoch塾";
  pres.company = "Epoch Juku";
  pres.author = "Epoch Juku";

  slides.forEach((s, i) => {
    const pageNum = i + 1;
    const render = RENDERERS[s.type];
    if (!render) {
      throw new Error(`Unknown slide type: ${s.type} (slide ${pageNum})`);
    }
    if (FRAMELESS_TYPES.has(s.type)) {
      render(pres, s, pageNum);
    } else {
      render(pres, s, pageNum, s.section || "");
    }
  });

  await pres.writeFile({ fileName: outputPath });
  console.log(`✓ wrote ${outputPath}`);
  console.log(`  ${slides.length} slides`);
  console.log(`  outDir: ${outDir}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
