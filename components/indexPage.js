// 02b Index Page — two-column table of contents.
//   left column: items 1..N/2
//   right column: items N/2+1..N
// Each row: number (Plex Mono, BLUE) + title (Klee One, INK).

import { COLORS, FONTS, SIZE, LAYOUT, pickTextStyle } from "./tokens.js";
import { applyFrame, PANEL_BOX } from "./frame.js";

export function renderIndexPage(pres, data, pageNum, section = "") {
  const slide = pres.addSlide();
  applyFrame(slide, pageNum, {
    section,
    sectionNumber: data.sectionNumber || "",
  });

  const items = Array.isArray(data.items) ? data.items : [];
  const half = Math.ceil(items.length / 2);
  const leftItems = items.slice(0, half);
  const rightItems = items.slice(half);

  const colW = (PANEL_BOX.w - 1.6) / 2;
  const colY = PANEL_BOX.y + 1.6;
  const colH = PANEL_BOX.h - 2.4;

  // Vertical divider
  slide.addShape("line", {
    x: PANEL_BOX.x + PANEL_BOX.w / 2,
    y: colY + 0.2,
    w: 0,
    h: colH - 0.4,
    line: { color: COLORS.GRAY_SOFT, width: 1 },
  });

  drawColumn(slide, leftItems, PANEL_BOX.x + 0.6, colY, colW, colH);
  drawColumn(slide, rightItems, PANEL_BOX.x + PANEL_BOX.w / 2 + 0.6, colY, colW, colH);
}

function drawColumn(slide, items, x, y, w, h) {
  if (items.length === 0) return;
  const rowH = Math.min(0.9, h / Math.max(items.length, 1));
  items.forEach((item, i) => {
    const rowY = y + i * rowH;
    const num = String(item.number || (i + 1)).padStart(2, "0");
    const title = String(item.title || "");

    slide.addText(num, {
      x,
      y: rowY,
      w: 0.9,
      h: rowH,
      fontFace: FONTS.MONO_EN,
      fontSize: 18,
      color: COLORS.BLUE,
      bold: true,
      valign: "middle",
    });

    slide.addText(title, {
      x: x + 1.0,
      y: rowY,
      w: w - 1.2,
      h: rowH,
      ...pickTextStyle(title, "body", 18),
      fontSize: 18,
      color: COLORS.INK,
      bold: true,
      valign: "middle",
    });
  });
}
