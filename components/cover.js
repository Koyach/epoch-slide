// 01 Cover — large centered title over WHITE background.
// Logo is rendered large here instead of the footer size (when asset exists).

import fs from "node:fs";
import { COLORS, FONTS, SIZE, LAYOUT, PATHS, LOGO_ASPECT, pickTextStyle } from "./tokens.js";
import { applyFrame } from "./frame.js";

export function renderCover(pres, data, pageNum) {
  const { title = "", subtitle = "" } = data;
  const date = data.date == null ? "" : String(
    data.date instanceof Date ? data.date.toISOString().slice(0, 10) : data.date,
  );
  const slide = pres.addSlide();

  applyFrame(slide, pageNum, { showLogo: false, showPage: false });

  if (fs.existsSync(PATHS.LOGO)) {
    const logoW = 5.5;
    const logoH = logoW / LOGO_ASPECT;
    slide.addImage({
      path: PATHS.LOGO,
      x: (LAYOUT.W - logoW) / 2,
      y: 1.6,
      w: logoW,
      h: logoH,
    });
  }

  slide.addText(title, {
    x: LAYOUT.MARGIN,
    y: 3.0,
    w: LAYOUT.W - LAYOUT.MARGIN * 2,
    h: 2.2,
    ...pickTextStyle(title, "display", SIZE.COVER_TITLE),
    fontSize: SIZE.COVER_TITLE,
    color: COLORS.BLUE,
    bold: true,
    align: "center",
    valign: "middle",
  });

  if (subtitle) {
    slide.addText(subtitle, {
      x: LAYOUT.MARGIN,
      y: 5.4,
      w: LAYOUT.W - LAYOUT.MARGIN * 2,
      h: 0.6,
      ...pickTextStyle(subtitle, "body", SIZE.SUBTITLE),
      fontSize: SIZE.SUBTITLE,
      color: COLORS.INK,
      align: "center",
    });
  }

  if (date) {
    slide.addText(date, {
      x: LAYOUT.MARGIN,
      y: 6.2,
      w: LAYOUT.W - LAYOUT.MARGIN * 2,
      h: 0.4,
      fontFace: FONTS.MONO_EN,
      fontSize: SIZE.SMALL,
      color: COLORS.GRAY,
      align: "center",
      charSpacing: 2,
    });
  }
}
