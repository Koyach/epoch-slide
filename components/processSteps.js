// 05d Process Steps — three columns with icon/number + heading + body.

import { COLORS, FONTS, SIZE, LAYOUT, pickTextStyle } from "./tokens.js";
import { applyFrame, PANEL_BOX } from "./frame.js";

export function renderProcessSteps(pres, data, pageNum, section = "") {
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
  const cardH = 4.0;
  const gap = 0.4;
  const totalW = cardW * 3 + gap * 2;
  const startX = PANEL_BOX.x + (PANEL_BOX.w - totalW) / 2;
  const cardY = PANEL_BOX.y + 1.9;

  items.forEach((item, i) => {
    const cx = startX + i * (cardW + gap);

    // Card with shadow effect (rounded rect)
    slide.addShape("roundRect", {
      x: cx,
      y: cardY,
      w: cardW,
      h: cardH,
      fill: { color: COLORS.WHITE },
      line: { color: COLORS.BLUE_SOFT, width: 1 },
      rectRadius: 0.1,
    });

    // Icon area (top half, decorative)
    const iconY = cardY + 0.4;
    const iconH = 1.4;
    if (item.icon) {
      slide.addText(String(item.icon), {
        x: cx,
        y: iconY,
        w: cardW,
        h: iconH,
        fontSize: 56,
        color: COLORS.BLUE,
        align: "center",
        valign: "middle",
      });
    } else {
      // Fallback: number circle
      const num = String(i + 1).padStart(2, "0");
      slide.addShape("ellipse", {
        x: cx + (cardW - 1.2) / 2,
        y: iconY + 0.1,
        w: 1.2,
        h: 1.2,
        fill: { color: COLORS.BLUE_SOFT },
        line: { type: "none" },
      });
      slide.addText(num, {
        x: cx + (cardW - 1.2) / 2,
        y: iconY + 0.1,
        w: 1.2,
        h: 1.2,
        fontFace: FONTS.MONO_EN,
        fontSize: 32,
        color: COLORS.BLUE,
        bold: true,
        align: "center",
        valign: "middle",
      });
    }

    if (item.heading) {
      slide.addText(item.heading, {
        x: cx + 0.2,
        y: cardY + iconH + 0.6,
        w: cardW - 0.4,
        h: 0.5,
        ...pickTextStyle(item.heading, "display", 16),
        fontSize: 16,
        color: COLORS.INK,
        bold: true,
        align: "center",
      });
    }

    if (item.body) {
      slide.addText(item.body, {
        x: cx + 0.2,
        y: cardY + iconH + 1.2,
        w: cardW - 0.4,
        h: cardH - iconH - 1.4,
        ...pickTextStyle(item.body, "body", 11),
        fontSize: 11,
        color: COLORS.GRAY,
        align: "center",
        valign: "top",
      });
    }
  });
}
