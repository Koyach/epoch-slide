// 08 Timeline — horizontal phases (max 4) with a rightArrow shape
// inserted between each pair of nodes.

import { COLORS, FONTS, SIZE, LAYOUT, pickTextStyle } from "./tokens.js";
import { applyFrame } from "./frame.js";

const MAX_NODES = 4;
const ARROW_W = 0.5;
const ARROW_H = 0.4;

export function renderTimeline(pres, data, pageNum, section = "") {
  const { title = "", nodes = [] } = data;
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

  const list = nodes.slice(0, MAX_NODES);
  const n = list.length;
  if (n === 0) return;

  const rowY = 2.5;
  const rowH = 3.6;
  const totalW = LAYOUT.W - LAYOUT.MARGIN * 2;
  const arrowsW = ARROW_W * (n - 1);
  const nodeW = (totalW - arrowsW) / n;

  for (let i = 0; i < n; i++) {
    const node = list[i];
    const x = LAYOUT.MARGIN + i * (nodeW + ARROW_W);
    renderNode(slide, node, x, rowY, nodeW, rowH);

    if (i < n - 1) {
      const ax = x + nodeW;
      const ay = rowY + rowH / 2 - ARROW_H / 2;
      slide.addShape("rightArrow", {
        x: ax,
        y: ay,
        w: ARROW_W,
        h: ARROW_H,
        fill: { color: COLORS.BLUE },
        line: { color: COLORS.BLUE, width: 0 },
      });
    }
  }
}

function renderNode(slide, node, x, y, w, h) {
  const label = String(node.label ?? "");
  const heading = String(node.heading ?? "");
  const body = String(node.body ?? "");

  slide.addShape("rect", {
    x,
    y,
    w,
    h,
    fill: { color: COLORS.WHITE },
    line: { color: COLORS.GRAY, width: 0.75 },
  });

  let cursorY = y + 0.3;

  if (label) {
    slide.addText(label.toUpperCase(), {
      x: x + 0.25,
      y: cursorY,
      w: w - 0.5,
      h: 0.3,
      fontFace: FONTS.MONO_EN,
      fontSize: SIZE.META,
      color: COLORS.BLUE,
      bold: true,
      charSpacing: 3,
    });
    cursorY += 0.45;
  }

  if (heading) {
    slide.addText(heading.toUpperCase(), {
      x: x + 0.25,
      y: cursorY,
      w: w - 0.5,
      h: 0.8,
      ...pickTextStyle(heading, "display", SIZE.SECTION - 4),
      fontSize: SIZE.SECTION - 4,
      color: COLORS.INK,
      bold: true,
    });
    cursorY += 0.9;
  }

  if (body) {
    slide.addText(body, {
      x: x + 0.25,
      y: cursorY,
      w: w - 0.5,
      h: h - (cursorY - y) - 0.25,
      ...pickTextStyle(body, "body", SIZE.BODY - 3),
      fontSize: SIZE.BODY - 3,
      color: COLORS.INK,
      valign: "top",
      paraSpaceAfter: 3,
    });
  }
}
