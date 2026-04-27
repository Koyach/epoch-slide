// 02 Section Divider — horizontal: number (Plex Mono MAIN) on left,
// title (Garamond Bold MAIN) on right. Optional caption at bottom-right.

import { COLORS, FONTS, SIZE, LAYOUT, pickTextStyle } from "./tokens.js";
import { applyFrame } from "./frame.js";

export function renderSectionDivider(pres, data, pageNum, section = "") {
  const { number = "", title = "", caption = "" } = data;
  const slide = pres.addSlide();
  applyFrame(slide, pageNum, { section });

  const centerY = LAYOUT.H / 2 - 0.9;

  const numStr = number ? String(number).padStart(2, "0") : "";
  const numW = 2.2;

  if (numStr) {
    slide.addText(numStr, {
      x: LAYOUT.MARGIN,
      y: centerY,
      w: numW,
      h: 1.8,
      fontFace: FONTS.MONO_EN,
      fontSize: 60,
      color: COLORS.BLUE,
      bold: true,
      align: "left",
      valign: "middle",
      charSpacing: 2,
    });
  }

  const titleX = LAYOUT.MARGIN + (numStr ? numW + LAYOUT.GAP : 0);
  slide.addText(title.toUpperCase(), {
    x: titleX,
    y: centerY,
    w: LAYOUT.W - titleX - LAYOUT.MARGIN,
    h: 1.8,
    ...pickTextStyle(title, "display", 64),
    fontSize: 64,
    color: COLORS.BLUE,
    bold: true,
    align: "left",
    valign: "middle",
  });

  if (caption) {
    slide.addText(caption.toUpperCase(), {
      x: LAYOUT.MARGIN,
      y: LAYOUT.H - 1.3,
      w: LAYOUT.W - LAYOUT.MARGIN * 2,
      h: 0.4,
      ...pickTextStyle(caption, "body", SIZE.SUBTITLE - 2),
      fontSize: SIZE.SUBTITLE - 2,
      color: COLORS.INK,
      align: "right",
    });
  }
}
