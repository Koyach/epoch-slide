// 06 Market Size — three horizontal segments (e.g., TAM/SAM/SOM).
// Each segment: optional GRAY side label ("PROBLEM"/"SOLUTION"/custom),
// segment name (MAIN), big value, caption. All body copy uses WHITE —
// problem/solution differentiation is carried by the GRAY label, not color.

import { COLORS, FONTS, SIZE, LAYOUT, pickTextStyle } from "./tokens.js";
import { applyFrame } from "./frame.js";

export function renderMarketSize(pres, data, pageNum, section = "") {
  const {
    title = "",
    segments = [],
    footnote = "",
  } = data;
  const slide = pres.addSlide();
  applyFrame(slide, pageNum, { section });

  slide.addText(title.toUpperCase(), {
    x: LAYOUT.MARGIN,
    y: 0.8,
    w: LAYOUT.W - LAYOUT.MARGIN * 2,
    h: 0.8,
    ...pickTextStyle(title, "display", SIZE.TITLE),
    fontSize: SIZE.TITLE,
    color: COLORS.BLUE,
    bold: true,
  });

  const list = segments.slice(0, 3);
  const n = list.length;
  if (n === 0) return;

  const segY = 2.3;
  const segH = 4.2;
  const totalW = LAYOUT.W - LAYOUT.MARGIN * 2;
  const segW = totalW / n;

  for (let i = 0; i < n; i++) {
    const seg = list[i];
    const x = LAYOUT.MARGIN + i * segW;
    renderSegment(slide, seg, x, segY, segW, segH);

    if (i > 0) {
      slide.addShape("line", {
        x,
        y: segY + 0.2,
        w: 0,
        h: segH - 0.4,
        line: { color: COLORS.GRAY, width: 0.5 },
      });
    }
  }

  if (footnote) {
    slide.addText(footnote, {
      x: LAYOUT.MARGIN,
      y: LAYOUT.H - 1.0,
      w: LAYOUT.W - LAYOUT.MARGIN * 2,
      h: 0.3,
      fontFace: FONTS.MONO_EN,
      fontSize: SIZE.SMALL - 2,
      color: COLORS.GRAY,
      align: "center",
      italic: true,
    });
  }
}

function renderSegment(slide, seg, x, y, w, h) {
  const {
    side = "",
    name = "",
    value = "",
    suffix = "",
    caption = "",
  } = seg;

  const pad = 0.3;
  let cy = y + pad;

  if (side) {
    slide.addText(side.toUpperCase(), {
      x: x + pad,
      y: cy,
      w: w - pad * 2,
      h: 0.3,
      fontFace: FONTS.MONO_EN,
      fontSize: SIZE.META,
      color: COLORS.GRAY,
      bold: true,
      align: "center",
      charSpacing: 3,
    });
    cy += 0.4;
  }

  if (name) {
    slide.addText(name.toUpperCase(), {
      x: x + pad,
      y: cy,
      w: w - pad * 2,
      h: 0.5,
      ...pickTextStyle(name, "display", SIZE.SECTION - 4),
      fontSize: SIZE.SECTION - 4,
      color: COLORS.BLUE,
      bold: true,
      align: "center",
    });
    cy += 0.6;
  }

  const valueRuns = [
    {
      text: String(value || ""),
      options: {
        fontFace: FONTS.MONO_EN,
        fontSize: 72,
        color: COLORS.INK,
        bold: true,
      },
    },
  ];
  if (suffix) {
    valueRuns.push({
      text: suffix,
      options: {
        fontFace: FONTS.MONO_EN,
        fontSize: 32,
        color: COLORS.INK,
        bold: true,
      },
    });
  }
  slide.addText(valueRuns, {
    x: x + pad,
    y: cy,
    w: w - pad * 2,
    h: 1.4,
    align: "center",
    valign: "middle",
  });
  cy += 1.5;

  if (caption) {
    slide.addText(caption, {
      x: x + pad,
      y: cy,
      w: w - pad * 2,
      h: h - (cy - y) - pad,
      ...pickTextStyle(caption, "body", SIZE.BODY - 2),
      fontSize: SIZE.BODY - 2,
      color: COLORS.INK,
      align: "center",
      valign: "top",
      paraSpaceAfter: 4,
    });
  }
}
