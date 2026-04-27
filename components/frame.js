// Common frame applied to every slide:
//   - WHITE background
//   - top BLUE_SOFT thin band（控えめなブランド表現）
//   - top-left section label（IBM Plex Mono, GRAY）
//   - bottom-center logo（任意：ロゴ未配置の場合スキップ）
//   - bottom-left copyright
//   - bottom-right page number

import fs from "node:fs";
import { COLORS, FONTS, SIZE, LAYOUT, PATHS, LOGO_ASPECT, pickFont } from "./tokens.js";

export function applyFrame(slide, pageNum, opts = {}) {
  const { section = "", showLogo = true, showPage = true } = opts;

  // White background
  slide.background = { color: COLORS.WHITE };

  // Thin BLUE_SOFT band near the top — subtle brand cue
  slide.addShape("rect", {
    x: 0,
    y: LAYOUT.MARGIN - 0.05,
    w: LAYOUT.W,
    h: 0.04,
    fill: { color: COLORS.BLUE_SOFT },
    line: { type: "none" },
  });

  // Section label (top-left)
  if (section) {
    slide.addText(
      [
        {
          text: `· ${section.toUpperCase()}`,
          options: { fontFace: pickFont(section, "mono") },
        },
      ],
      {
        x: LAYOUT.MARGIN,
        y: LAYOUT.MARGIN - 0.3,
        w: 6,
        h: 0.3,
        fontSize: SIZE.META,
        color: COLORS.GRAY,
        bold: false,
        charSpacing: 2,
      },
    );
  }

  // Logo (bottom-center) — only when asset exists
  if (showLogo && fs.existsSync(PATHS.LOGO)) {
    const logoW = 1.4;
    const logoH = logoW / LOGO_ASPECT;
    slide.addImage({
      path: PATHS.LOGO,
      x: (LAYOUT.W - logoW) / 2,
      y: LAYOUT.H - 0.4 - logoH / 2,
      w: logoW,
      h: logoH,
    });
  }

  // Copyright (bottom-left)
  slide.addText("© 2026 EPOCH JUKU", {
    x: LAYOUT.MARGIN,
    y: LAYOUT.H - 0.4,
    w: 4,
    h: 0.3,
    fontFace: FONTS.MONO_EN,
    fontSize: 8,
    color: COLORS.GRAY,
    charSpacing: 1,
  });

  // Page number (bottom-right)
  if (showPage) {
    slide.addText(String(pageNum).padStart(2, "0"), {
      x: LAYOUT.W - LAYOUT.MARGIN - 1,
      y: LAYOUT.H - 0.4,
      w: 1,
      h: 0.3,
      fontFace: FONTS.MONO_EN,
      fontSize: SIZE.META,
      color: COLORS.INK,
      align: "right",
    });
  }
}
