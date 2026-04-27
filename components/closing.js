// 11 Closing — large centered message + logo + optional CTA. No page number.

import fs from "node:fs";
import { COLORS, LAYOUT, PATHS, LOGO_ASPECT, pickTextStyle } from "./tokens.js";
import { applyFrame } from "./frame.js";

export function renderClosing(pres, data, pageNum) {
  const { message = "", cta = "" } = data;
  const slide = pres.addSlide();
  applyFrame(slide, pageNum, { showLogo: false, showPage: false });

  slide.addText(message, {
    x: LAYOUT.MARGIN,
    y: 1.8,
    w: LAYOUT.W - LAYOUT.MARGIN * 2,
    h: 2.5,
    ...pickTextStyle(message, "display", 60),
    fontSize: 60,
    color: COLORS.BLUE,
    bold: true,
    align: "center",
    valign: "middle",
  });

  let logoH = 0;
  if (fs.existsSync(PATHS.LOGO)) {
    const logoW = 3.0;
    logoH = logoW / LOGO_ASPECT;
    slide.addImage({
      path: PATHS.LOGO,
      x: (LAYOUT.W - logoW) / 2,
      y: 5.0,
      w: logoW,
      h: logoH,
    });
  }

  if (cta) {
    slide.addText(cta, {
      x: LAYOUT.MARGIN,
      y: 5.0 + logoH + 0.2,
      w: LAYOUT.W - LAYOUT.MARGIN * 2,
      h: 0.4,
      ...pickTextStyle(cta, "body", 18),
      fontSize: 18,
      color: COLORS.INK,
      align: "center",
    });
  }
}
