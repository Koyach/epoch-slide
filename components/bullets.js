// 03 Bullets — title at top, up to 5 numbered items.
// Each item: two-digit index (MAIN, mono) + headline + optional detail.

import { COLORS, FONTS, SIZE, LAYOUT, pickTextStyle } from "./tokens.js";
import { applyFrame } from "./frame.js";

const MAX_ITEMS = 5;

export function renderBullets(pres, data, pageNum, section = "") {
  const { title = "", items = [] } = data;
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

  const list = items.slice(0, MAX_ITEMS);
  const n = list.length;
  if (n === 0) return;

  const listY = 2.1;
  const listH = 4.4;
  const rowGap = 0.2;
  const rowH = (listH - rowGap * (n - 1)) / n;

  const idxW = 0.9;
  const textX = LAYOUT.MARGIN + idxW + LAYOUT.GAP;
  const textW = LAYOUT.W - textX - LAYOUT.MARGIN;

  for (let i = 0; i < n; i++) {
    const it = list[i];
    const headline = it.headline || it.title || "";
    const detail = it.detail || it.body || "";
    const y = listY + i * (rowH + rowGap);

    slide.addText(String(i + 1).padStart(2, "0"), {
      x: LAYOUT.MARGIN,
      y,
      w: idxW,
      h: rowH,
      fontFace: FONTS.MONO_EN,
      fontSize: 28,
      color: COLORS.BLUE,
      bold: true,
      align: "left",
      valign: "top",
      charSpacing: 2,
    });

    slide.addShape("line", {
      x: textX,
      y: y + 0.05,
      w: textW,
      h: 0,
      line: { color: COLORS.GRAY, width: 0.5 },
    });

    if (headline) {
      slide.addText(headline.toUpperCase(), {
        x: textX,
        y: y + 0.15,
        w: textW,
        h: detail ? rowH * 0.45 : rowH - 0.15,
        ...pickTextStyle(headline, "display", SIZE.SECTION - 4),
        fontSize: SIZE.SECTION - 4,
        color: COLORS.INK,
        bold: true,
        valign: "top",
      });
    }

    if (detail) {
      slide.addText(detail, {
        x: textX,
        y: y + (headline ? rowH * 0.5 + 0.15 : 0.15),
        w: textW,
        h: rowH - (headline ? rowH * 0.5 + 0.15 : 0.15),
        ...pickTextStyle(detail, "body", SIZE.BODY - 2),
        fontSize: SIZE.BODY - 2,
        color: COLORS.INK,
        valign: "top",
        paraSpaceAfter: 3,
      });
    }
  }
}
