// Common frame applied to every slide:
//   - WHITE background
//   - decorative wave gradient (bottom-left main, top-right accent)
//   - inner white "paper" panel with thin INK border
//   - top-right logo + brand name
//   - bottom-left section number + title (e.g. "01 特徴と選ばれる理由")
//   - bottom-right page number
//   - bottom-left edge copyright

import fs from "node:fs";
import { COLORS, FONTS, SIZE, LAYOUT, PATHS, LOGO_ASPECT, pickFont } from "./tokens.js";

const PANEL = {
  x: 0.45,
  y: 0.4,
  w: LAYOUT.W - 0.9,
  h: LAYOUT.H - 0.8,
};

export function applyFrame(slide, pageNum, opts = {}) {
  const {
    section = "",
    sectionNumber = "",
    showLogo = true,
    showPage = true,
    decoration = "default", // "default" | "minimal" | "none"
  } = opts;

  // 1. White base
  slide.background = { color: COLORS.WHITE };

  // 2. Decorative gradient layers (PDF-inspired)
  if (decoration !== "none") {
    drawDecoration(slide, decoration);
  }

  // 3. Inner paper panel (white with subtle INK border)
  slide.addShape("rect", {
    x: PANEL.x,
    y: PANEL.y,
    w: PANEL.w,
    h: PANEL.h,
    fill: { color: COLORS.WHITE },
    line: { color: COLORS.INK, width: 0.5 },
  });

  // 4. Logo top-right inside panel
  if (showLogo && fs.existsSync(PATHS.LOGO)) {
    const logoW = 1.6;
    const logoH = logoW / LOGO_ASPECT;
    slide.addImage({
      path: PATHS.LOGO,
      x: PANEL.x + PANEL.w - logoW - 0.3,
      y: PANEL.y + 0.25,
      w: logoW,
      h: logoH,
    });
  } else if (showLogo) {
    // Text fallback: 「Epoch 塾」
    slide.addText(
      [
        { text: "Epoch", options: { fontFace: FONTS.DISPLAY_EN, bold: true } },
        { text: " 塾", options: { fontFace: FONTS.DISPLAY_JP, bold: true } },
      ],
      {
        x: PANEL.x + PANEL.w - 2.0,
        y: PANEL.y + 0.25,
        w: 1.7,
        h: 0.4,
        fontSize: 16,
        color: COLORS.INK,
        align: "right",
        valign: "middle",
      },
    );
  }

  // 5. Bottom-left: section number + title (PDF-style nav)
  if (section || sectionNumber) {
    const navText = sectionNumber
      ? `${sectionNumber}  ${section}`
      : section;
    slide.addText(navText, {
      x: PANEL.x + 0.3,
      y: PANEL.y + PANEL.h - 0.5,
      w: 6,
      h: 0.3,
      fontFace: pickFont(navText, "body"),
      fontSize: SIZE.META + 1,
      color: COLORS.INK,
      bold: false,
    });
  }

  // 6. Page number (bottom-right, outside panel)
  if (showPage) {
    slide.addText(String(pageNum).padStart(2, "0"), {
      x: LAYOUT.W - LAYOUT.MARGIN - 0.8,
      y: LAYOUT.H - 0.32,
      w: 0.8,
      h: 0.25,
      fontFace: FONTS.MONO_EN,
      fontSize: 9,
      color: COLORS.GRAY,
      align: "right",
    });
  }

  // 7. Copyright (bottom-left, outside panel)
  slide.addText("© 2026 EPOCH JUKU", {
    x: LAYOUT.MARGIN - 0.3,
    y: LAYOUT.H - 0.32,
    w: 4,
    h: 0.25,
    fontFace: FONTS.MONO_EN,
    fontSize: 7,
    color: COLORS.GRAY,
    charSpacing: 1,
  });
}

// Decorative gradient waves outside the inner panel.
// pptxgenjs has no real wave shape, so we approximate with overlapping
// translucent ellipses + subtle rectangles.
function drawDecoration(slide, mode) {
  // Bottom-left wave layers
  const layers = [
    { color: "BCE3EA", x: -2.5, y: 4.8, w: 8.5, h: 4.5, alpha: 50 }, // light cyan
    { color: "9CCFE3", x: -1.8, y: 5.4, w: 7.5, h: 3.6, alpha: 40 }, // mid cyan
    { color: "7AAFC9", x: -1.2, y: 6.0, w: 6.5, h: 3.0, alpha: 35 }, // mid blue
    { color: "5B8AB5", x: -0.5, y: 6.4, w: 5.5, h: 2.5, alpha: 30 }, // deeper blue
  ];
  for (const layer of layers) {
    slide.addShape("ellipse", {
      x: layer.x,
      y: layer.y,
      w: layer.w,
      h: layer.h,
      fill: { color: layer.color, transparency: layer.alpha },
      line: { type: "none" },
    });
  }

  // Top-right gradient strip (subtle)
  if (mode !== "minimal") {
    slide.addShape("rect", {
      x: LAYOUT.W - 4.5,
      y: -0.5,
      w: 5.5,
      h: 1.6,
      fill: { color: "BCE3EA", transparency: 60 },
      line: { type: "none" },
    });
    slide.addShape("rect", {
      x: LAYOUT.W - 3.0,
      y: -0.3,
      w: 4.0,
      h: 1.0,
      fill: { color: "9CCFE3", transparency: 65 },
      line: { type: "none" },
    });
  }

  // Bottom-right tiny accent
  slide.addShape("rect", {
    x: LAYOUT.W - 1.5,
    y: LAYOUT.H - 2.0,
    w: 2.0,
    h: 2.5,
    fill: { color: "BCE3EA", transparency: 70 },
    line: { type: "none" },
  });
}

export const PANEL_BOX = PANEL;
