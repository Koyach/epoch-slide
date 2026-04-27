// 09b Pricing Table — header row in colored cells, body rows in INK on WHITE.

import { COLORS, FONTS, SIZE, LAYOUT, pickTextStyle } from "./tokens.js";
import { applyFrame, PANEL_BOX } from "./frame.js";

const HEADER_COLORS = {
  soft: "DBEAFE",
  blue: "9DD7DD",
  deep: "7AAFC9",
  ink: "1E3A5F",
};

export function renderPricingTable(pres, data, pageNum, section = "") {
  const slide = pres.addSlide();
  applyFrame(slide, pageNum, {
    section,
    sectionNumber: data.sectionNumber || "",
  });

  if (data.title) {
    slide.addText(data.title, {
      x: PANEL_BOX.x + 0.6,
      y: PANEL_BOX.y + 0.7,
      w: PANEL_BOX.w - 1.2,
      h: 0.6,
      ...pickTextStyle(data.title, "display", 22),
      fontSize: 22,
      color: COLORS.INK,
      bold: true,
      align: "left",
    });
  }

  const plans = Array.isArray(data.plans) ? data.plans : [];
  const rows = Array.isArray(data.rows) ? data.rows : [];

  const cols = plans.length + 1;
  const colW = (PANEL_BOX.w - 1.2) / cols;
  const tableX = PANEL_BOX.x + 0.6;
  const tableY = PANEL_BOX.y + 1.7;
  const headerH = 0.7;
  const rowH = Math.min(0.85, (PANEL_BOX.h - 3.0) / Math.max(rows.length, 1));

  // Header row
  slide.addShape("rect", {
    x: tableX,
    y: tableY,
    w: colW,
    h: headerH,
    fill: { color: COLORS.BLUE_SOFT },
    line: { color: COLORS.INK, width: 0.5 },
  });

  plans.forEach((plan, i) => {
    const x = tableX + colW * (i + 1);
    const fill = HEADER_COLORS[plan.color] || HEADER_COLORS.blue;
    slide.addShape("rect", {
      x,
      y: tableY,
      w: colW,
      h: headerH,
      fill: { color: fill },
      line: { color: COLORS.INK, width: 0.5 },
    });
    slide.addText(String(plan.name || ""), {
      x,
      y: tableY,
      w: colW,
      h: headerH,
      ...pickTextStyle(plan.name || "", "display", 16),
      fontSize: 16,
      color: COLORS.INK,
      bold: true,
      align: "center",
      valign: "middle",
    });
  });

  // Data rows
  rows.forEach((row, ri) => {
    const y = tableY + headerH + rowH * ri;
    // Label cell
    slide.addShape("rect", {
      x: tableX,
      y,
      w: colW,
      h: rowH,
      fill: { color: COLORS.WHITE },
      line: { color: COLORS.INK, width: 0.5 },
    });
    slide.addText(String(row.label || ""), {
      x: tableX,
      y,
      w: colW,
      h: rowH,
      ...pickTextStyle(row.label || "", "body", 14),
      fontSize: 14,
      color: COLORS.INK,
      bold: true,
      align: "center",
      valign: "middle",
    });

    const values = Array.isArray(row.values) ? row.values : [];
    values.forEach((v, ci) => {
      const x = tableX + colW * (ci + 1);
      slide.addShape("rect", {
        x,
        y,
        w: colW,
        h: rowH,
        fill: { color: COLORS.WHITE },
        line: { color: COLORS.INK, width: 0.5 },
      });
      slide.addText(String(v), {
        x,
        y,
        w: colW,
        h: rowH,
        ...pickTextStyle(String(v), "body", 14),
        fontSize: 14,
        color: COLORS.INK,
        align: "center",
        valign: "middle",
      });
    });
  });
}
