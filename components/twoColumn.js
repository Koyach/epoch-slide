// 04 Two Column — title at top, 2 columns divided by a thin GRAY vertical line.

import { COLORS, FONTS, SIZE, LAYOUT, pickTextStyle } from "./tokens.js";
import { applyFrame } from "./frame.js";

export function renderTwoColumn(pres, data, pageNum, section = "") {
  const {
    title = "",
    left = { heading: "", body: "" },
    right = { heading: "", body: "" },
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

  const contentY = 2.0;
  const contentH = 4.3;
  const colW = (LAYOUT.W - LAYOUT.MARGIN * 2 - LAYOUT.GAP) / 2;

  slide.addShape("line", {
    x: LAYOUT.W / 2,
    y: contentY,
    w: 0,
    h: contentH,
    line: { color: COLORS.GRAY, width: 0.75 },
  });

  renderColumn(slide, left, LAYOUT.MARGIN, contentY, colW, contentH);
  renderColumn(
    slide,
    right,
    LAYOUT.MARGIN + colW + LAYOUT.GAP,
    contentY,
    colW,
    contentH,
  );
}

function renderColumn(slide, col, x, y, w, h) {
  const { heading = "", body = "" } = col;

  if (heading) {
    slide.addText(heading.toUpperCase(), {
      x,
      y,
      w,
      h: 0.6,
      ...pickTextStyle(heading, "display", SIZE.SECTION),
      fontSize: SIZE.SECTION,
      color: COLORS.BLUE,
      bold: true,
    });
  }

  if (body) {
    slide.addText(body, {
      x,
      y: y + 0.9,
      w,
      h: h - 0.9,
      ...pickTextStyle(body, "body", SIZE.BODY),
      fontSize: SIZE.BODY,
      color: COLORS.INK,
      valign: "top",
      paraSpaceAfter: 6,
    });
  }
}
