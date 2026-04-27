// 05c Testimonials — three customer voices with photo + quote + name.

import fs from "node:fs";
import { COLORS, FONTS, SIZE, LAYOUT, pickTextStyle } from "./tokens.js";
import { applyFrame, PANEL_BOX } from "./frame.js";

export function renderTestimonials(pres, data, pageNum, section = "") {
  const slide = pres.addSlide();
  applyFrame(slide, pageNum, {
    section,
    sectionNumber: data.sectionNumber || "",
  });

  if (data.title) {
    slide.addText(data.title, {
      x: PANEL_BOX.x + 0.6,
      y: PANEL_BOX.y + 0.9,
      w: PANEL_BOX.w - 1.2,
      h: 0.7,
      ...pickTextStyle(data.title, "display", 24),
      fontSize: 24,
      color: COLORS.INK,
      bold: true,
      align: "center",
    });
  }

  const items = Array.isArray(data.items) ? data.items.slice(0, 3) : [];
  const cardW = 2.6;
  const cardH = 4.3;
  const gap = 0.4;
  const totalW = cardW * 3 + gap * 2;
  const startX = PANEL_BOX.x + (PANEL_BOX.w - totalW) / 2;
  const cardY = PANEL_BOX.y + 1.9;

  items.forEach((item, i) => {
    const cx = startX + i * (cardW + gap);

    // Photo area (top)
    const photoH = 1.4;
    if (item.photo && fs.existsSync(item.photo)) {
      slide.addImage({
        path: item.photo,
        x: cx,
        y: cardY,
        w: cardW,
        h: photoH,
      });
    } else {
      // Placeholder: filled rounded rect with initial
      slide.addShape("roundRect", {
        x: cx,
        y: cardY,
        w: cardW,
        h: photoH,
        fill: { color: COLORS.BLUE_SOFT },
        line: { type: "none" },
        rectRadius: 0.05,
      });
      const initial = String(item.name || "?").trim().charAt(0);
      slide.addText(initial, {
        x: cx,
        y: cardY,
        w: cardW,
        h: photoH,
        fontFace: FONTS.DISPLAY_EN,
        fontSize: 56,
        color: COLORS.BLUE,
        bold: true,
        align: "center",
        valign: "middle",
      });
    }

    // Quote card (below photo)
    const quoteY = cardY + photoH + 0.05;
    const quoteH = cardH - photoH - 0.05;
    slide.addShape("roundRect", {
      x: cx,
      y: quoteY,
      w: cardW,
      h: quoteH,
      fill: { color: COLORS.WHITE },
      line: { color: COLORS.GRAY_SOFT, width: 0.5 },
      rectRadius: 0.05,
    });

    if (item.headline) {
      slide.addText(item.headline, {
        x: cx + 0.2,
        y: quoteY + 0.3,
        w: cardW - 0.4,
        h: 0.6,
        ...pickTextStyle(item.headline, "display", 14),
        fontSize: 14,
        color: COLORS.INK,
        bold: true,
        align: "center",
      });
    }

    if (item.body) {
      slide.addText(item.body, {
        x: cx + 0.2,
        y: quoteY + 1.0,
        w: cardW - 0.4,
        h: quoteH - 1.6,
        ...pickTextStyle(item.body, "body", 10),
        fontSize: 10,
        color: COLORS.GRAY,
        align: "left",
      });
    }

    const nameLine = [item.name, item.result].filter(Boolean).join("　");
    if (nameLine) {
      slide.addText(nameLine, {
        x: cx + 0.2,
        y: quoteY + quoteH - 0.45,
        w: cardW - 0.4,
        h: 0.3,
        ...pickTextStyle(nameLine, "body", 10),
        fontSize: 10,
        color: COLORS.INK,
        align: "right",
      });
    }
  });
}
