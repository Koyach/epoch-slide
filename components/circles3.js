// 05b Circles 3 — three circular feature highlights with keyword + caption.

import { COLORS, FONTS, SIZE, LAYOUT, pickTextStyle } from "./tokens.js";
import { applyFrame, PANEL_BOX } from "./frame.js";

const CIRCLE_TONES = [
  { fill: "DBEAFE", strokeOpacity: 80 }, // BLUE_SOFT pale
  { fill: "BFDBFE", strokeOpacity: 70 }, // mid soft blue
  { fill: "9DD7DD", strokeOpacity: 60 }, // light teal
];

export function renderCircles3(pres, data, pageNum, section = "") {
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
  const circleD = 2.4;
  const totalW = circleD * 3 + 0.6 * 2;
  const startX = PANEL_BOX.x + (PANEL_BOX.w - totalW) / 2;
  const circleY = PANEL_BOX.y + 1.9;

  items.forEach((item, i) => {
    const tone = CIRCLE_TONES[i % CIRCLE_TONES.length];
    const cx = startX + i * (circleD + 0.6);

    // dashed outer ring (decorative)
    slide.addShape("ellipse", {
      x: cx - 0.05,
      y: circleY - 0.05,
      w: circleD + 0.1,
      h: circleD + 0.1,
      fill: { type: "none" },
      line: { color: COLORS.GRAY, width: 0.75, dashType: "dash" },
    });

    // filled inner circle
    slide.addShape("ellipse", {
      x: cx,
      y: circleY,
      w: circleD,
      h: circleD,
      fill: { color: tone.fill },
      line: { type: "none" },
    });

    // keyword (large, centered)
    const kw = String(item.keyword || "");
    slide.addText(kw, {
      x: cx,
      y: circleY,
      w: circleD,
      h: circleD,
      ...pickTextStyle(kw, "display", 28),
      fontSize: 28,
      color: COLORS.INK,
      bold: true,
      align: "center",
      valign: "middle",
    });

    // heading below circle
    if (item.heading) {
      slide.addText(item.heading, {
        x: cx - 0.3,
        y: circleY + circleD + 0.25,
        w: circleD + 0.6,
        h: 0.5,
        ...pickTextStyle(item.heading, "body", 16),
        fontSize: 16,
        color: COLORS.INK,
        bold: true,
        align: "center",
      });
    }

    // detail
    if (item.detail) {
      slide.addText(item.detail, {
        x: cx - 0.3,
        y: circleY + circleD + 0.85,
        w: circleD + 0.6,
        h: 0.9,
        ...pickTextStyle(item.detail, "body", 11),
        fontSize: 11,
        color: COLORS.GRAY,
        align: "center",
      });
    }
  });
}
