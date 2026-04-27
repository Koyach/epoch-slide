// 07 Big Number — huge MAIN Plex Mono number as centerpiece.
// Supports: optional title, prefix/suffix around the number,
// caption (description), footnote (source).

import { COLORS, FONTS, SIZE, LAYOUT, pickTextStyle } from "./tokens.js";
import { applyFrame } from "./frame.js";

export function renderBigNumber(pres, data, pageNum, section = "") {
  const {
    title = "",
    value = "",
    prefix = "",
    suffix = "",
    caption = "",
    footnote = "",
  } = data;
  const slide = pres.addSlide();
  applyFrame(slide, pageNum, { section });

  if (title) {
    slide.addText(title.toUpperCase(), {
      x: LAYOUT.MARGIN,
      y: 0.8,
      w: LAYOUT.W - LAYOUT.MARGIN * 2,
      h: 0.6,
      ...pickTextStyle(title, "display", SIZE.SECTION),
      fontSize: SIZE.SECTION,
      color: COLORS.BLUE,
      bold: true,
    });
  }

  const numY = title ? 2.0 : 1.8;
  const numH = 3.2;

  const runs = [];
  if (prefix) {
    runs.push({
      text: prefix,
      options: {
        fontFace: FONTS.MONO_EN,
        fontSize: 48,
        color: COLORS.INK,
        bold: true,
      },
    });
  }
  runs.push({
    text: String(value),
    options: {
      fontFace: FONTS.MONO_EN,
      fontSize: SIZE.BIGNUM,
      color: COLORS.BLUE,
      bold: true,
    },
  });
  if (suffix) {
    runs.push({
      text: suffix,
      options: {
        fontFace: FONTS.MONO_EN,
        fontSize: 48,
        color: COLORS.INK,
        bold: true,
      },
    });
  }

  slide.addText(runs, {
    x: LAYOUT.MARGIN,
    y: numY,
    w: LAYOUT.W - LAYOUT.MARGIN * 2,
    h: numH,
    align: "center",
    valign: "middle",
    charSpacing: 0,
  });

  if (caption) {
    slide.addText(caption.toUpperCase(), {
      x: LAYOUT.MARGIN,
      y: numY + numH + 0.1,
      w: LAYOUT.W - LAYOUT.MARGIN * 2,
      h: 0.5,
      ...pickTextStyle(caption, "body", SIZE.SUBTITLE),
      fontSize: SIZE.SUBTITLE,
      color: COLORS.INK,
      align: "center",
    });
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
