// 07b Donut Chart — left donut chart + right headline copy.

import { COLORS, FONTS, SIZE, LAYOUT, pickTextStyle } from "./tokens.js";
import { applyFrame, PANEL_BOX } from "./frame.js";

const DONUT_COLORS = ["9DD7DD", "7AAFC9", "5B8AB5", "3F6FA0", "1E3A5F"];

export function renderDonutChart(pres, data, pageNum, section = "") {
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
      ...pickTextStyle(data.title, "display", 22),
      fontSize: 22,
      color: COLORS.INK,
      bold: true,
      align: "left",
    });
  }

  const segments = Array.isArray(data.segments) ? data.segments : [];
  const labels = segments.map((s) => s.label || "");
  const values = segments.map((s) => Number(s.value) || 0);
  const colors = segments.map((s, i) => s.color || DONUT_COLORS[i % DONUT_COLORS.length]);

  const chartX = PANEL_BOX.x + 0.6;
  const chartY = PANEL_BOX.y + 1.9;
  const chartSize = 3.6;

  pres.addChart
    ? null
    : null; // (kept for clarity; addChart is on slide instance)

  slide.addChart(pres.charts ? pres.charts.DOUGHNUT : "doughnut", [
    { name: data.title || "", labels, values },
  ], {
    x: chartX,
    y: chartY,
    w: chartSize,
    h: chartSize,
    chartColors: colors,
    showLegend: true,
    legendPos: "r",
    legendFontFace: FONTS.MONO_JP,
    legendFontSize: 10,
    legendColor: COLORS.INK,
    showPercent: true,
    dataLabelColor: COLORS.WHITE,
    dataLabelFontFace: FONTS.MONO_EN,
    dataLabelFontSize: 9,
    holeSize: 60,
  });

  // Right-side headline
  if (data.headline) {
    slide.addText(data.headline, {
      x: PANEL_BOX.x + chartSize + 1.4,
      y: PANEL_BOX.y + 2.6,
      w: PANEL_BOX.w - chartSize - 2.0,
      h: 2.0,
      ...pickTextStyle(data.headline, "display", 26),
      fontSize: 26,
      color: COLORS.INK,
      bold: true,
      align: "left",
      valign: "middle",
    });
  }

  if (data.note) {
    slide.addText(data.note, {
      x: PANEL_BOX.x + chartSize + 1.4,
      y: PANEL_BOX.y + 4.7,
      w: PANEL_BOX.w - chartSize - 2.0,
      h: 0.4,
      ...pickTextStyle(data.note, "body", 10),
      fontSize: 10,
      color: COLORS.GRAY,
    });
  }
}
